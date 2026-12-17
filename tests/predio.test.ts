import { test } from "node:test";
import assert from "node:assert/strict";
import { avaliarTarefa, planejar, ErroPredio, CATALOGO } from "../src/predio.ts";
import { executarDemo, relatorioDemo } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

test("status boundaries: overdue / due-soon (<=1 month) / ok", () => {
  const base = { id: "A", system: "water", periodicityMonths: 6 };
  assert.equal(avaliarTarefa({ ...base, monthsSinceLast: 6.1 }).status, "overdue");
  assert.equal(avaliarTarefa({ ...base, monthsSinceLast: 6 }).status, "due-soon");
  assert.equal(avaliarTarefa({ ...base, monthsSinceLast: 5 }).status, "due-soon");
  assert.equal(avaliarTarefa({ ...base, monthsSinceLast: 4.9 }).status, "ok");
  const t = avaliarTarefa({ ...base, monthsSinceLast: 9 });
  assert.equal(t.dueInMonths, -3);
  assert.equal(t.elapsedRatio, 1.5);
});

test("priority: overdue life-safety beats overdue cosmetic and ok tasks", () => {
  const fire = avaliarTarefa({ id: "F", system: "fire", periodicityMonths: 3, monthsSinceLast: 5 });
  const clean = avaliarTarefa({ id: "C", system: "cleaning", periodicityMonths: 3, monthsSinceLast: 5 });
  const ok = avaliarTarefa({ id: "O", system: "fire", periodicityMonths: 12, monthsSinceLast: 1 });
  assert.equal(fire.priority, "urgent");
  assert.ok(fire.priorityScore > clean.priorityScore);
  assert.ok(clean.priorityScore > ok.priorityScore);
  assert.equal(ok.priority, "low");
});

test("criticality defaults from system and can be overridden", () => {
  assert.equal(avaliarTarefa({ id: "A", system: "elevator", periodicityMonths: 1, monthsSinceLast: 0 }).criticality, 5);
  assert.equal(avaliarTarefa({ id: "A", system: "unknown-system", periodicityMonths: 1, monthsSinceLast: 0 }).criticality, 3);
  assert.equal(avaliarTarefa({ id: "A", system: "elevator", periodicityMonths: 1, monthsSinceLast: 0, criticality: 2 }).criticality, 2);
});

test("plan ordering: overdue first by priority, then due-soon, then ok", () => {
  const p = planejar({ building: "B", tasks: [
    { id: "OK", system: "gas", periodicityMonths: 12, monthsSinceLast: 1 },
    { id: "SOON", system: "roof", periodicityMonths: 6, monthsSinceLast: 5.5 },
    { id: "LATE-LOW", system: "garage", periodicityMonths: 6, monthsSinceLast: 9 },
    { id: "LATE-FIRE", system: "fire", periodicityMonths: 3, monthsSinceLast: 5 },
  ] });
  assert.deepEqual(p.plan.map((t) => t.id), ["LATE-FIRE", "LATE-LOW", "SOON", "OK"]);
  assert.equal(p.summary.counts.overdue, 2);
  assert.equal(p.summary.onTimePct, 50);
  assert.equal(p.summary.mostOverdueId, "LATE-LOW");
  assert.equal(p.summary.nextDueId, "SOON");
  assert.ok(p.summary.recommendations.includes("safety-overdue-first"));
});

test("summary aggregates by system and overdue cost", () => {
  const p = planejar([
    { id: "A", system: "fire", periodicityMonths: 12, monthsSinceLast: 13, estimatedCost: 100 },
    { id: "B", system: "fire", periodicityMonths: 3, monthsSinceLast: 2.5 },
    { id: "C", system: "pool", periodicityMonths: 3, monthsSinceLast: 1, estimatedCost: 50 },
  ]);
  assert.equal(p.summary.systemCount, 2);
  assert.equal(p.summary.overdueCost, 100);
  assert.deepEqual(p.summary.bySystem[0], { system: "fire", tasks: 2, overdue: 1, dueSoon: 1 });
});

test("all on time recommends keeping the rhythm", () => {
  const p = planejar([{ id: "A", system: "gas", periodicityMonths: 12, monthsSinceLast: 1 }]);
  assert.equal(p.summary.onTimePct, 100);
  assert.ok(p.summary.recommendations.includes("all-on-time"));
  assert.equal(p.summary.mostOverdueId, null);
});

test("validation rejects bad input with clear errors", () => {
  assert.throws(() => planejar([]), ErroPredio);
  assert.throws(() => planejar({ tasks: "nope" }), ErroPredio);
  assert.throws(() => planejar([{ id: "A", system: "water", periodicityMonths: 0, monthsSinceLast: 1 }]), /periodicityMonths/);
  assert.throws(() => planejar([{ id: "A", system: "water", periodicityMonths: 6, monthsSinceLast: -1 }]), /monthsSinceLast/);
  assert.throws(() => planejar([{ id: "A", system: "", periodicityMonths: 6, monthsSinceLast: 1 }]), /system/);
  assert.throws(() => planejar([{ id: "A", system: "water", periodicityMonths: 6, monthsSinceLast: 1, criticality: 9 }]), /criticality/);
  assert.throws(() => planejar([
    { id: "A", system: "water", periodicityMonths: 6, monthsSinceLast: 1 },
    { id: "A", system: "gas", periodicityMonths: 6, monthsSinceLast: 1 },
  ]), /duplicate/);
});

test("catalogue covers the classic systems with sane periodicities", () => {
  const systems = new Set(CATALOGO.map((c) => c.system));
  for (const s of ["elevator", "water", "fire", "facade", "electrical"])
    assert.ok(systems.has(s), `catalogue missing ${s}`);
  for (const c of CATALOGO) assert.ok(c.periodicityMonths >= 1 && c.periodicityMonths <= 60);
});

test("demo is deterministic with the documented numbers", () => {
  const a = executarDemo(), b = executarDemo();
  assert.deepEqual(a, b);
  assert.equal(a.summary.taskCount, 12);
  assert.equal(a.summary.systemCount, 11);
  assert.deepEqual(a.summary.counts, { ok: 4, "due-soon": 4, overdue: 4 });
  assert.equal(a.summary.onTimePct, 66.67);
  assert.equal(a.summary.overdueCost, 8100);
  assert.equal(a.plan[0].id, "T04");
  assert.equal(a.summary.mostOverdueId, "T12");
  assert.equal(a.summary.nextDueId, "T07");
  assert.ok(relatorioDemo(a).includes("2026-12-17"));
});

test("chart is deterministic SVG with one row per demo task", () => {
  const svg = gerarGrafico();
  assert.equal(svg, gerarGrafico());
  assert.ok(svg.startsWith("<svg"));
  assert.ok(svg.includes("#2dd4bf") && svg.includes("T04"));
});
