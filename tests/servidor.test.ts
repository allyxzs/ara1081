import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let server: Server;
let baseUrl = "";

before(async () => {
  server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  baseUrl = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
});
after(() => server.close());

test("GET /api/health exact contract", async () => {
  const r = await fetch(`${baseUrl}/api/health`);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara1081", porta: 10810 });
});

test("GET /api/demo returns the fictional building plan", async () => {
  const r = await fetch(`${baseUrl}/api/demo`);
  const d = await r.json();
  assert.equal(d.summary.taskCount, 12);
  assert.equal(d.summary.counts.overdue, 4);
  assert.equal(d.plan[0].id, "T04");
});

test("GET /api/catalog lists suggested systems", async () => {
  const d = await (await fetch(`${baseUrl}/api/catalog`)).json();
  assert.ok(d.catalog.some((c: { system: string }) => c.system === "elevator"));
});

test("POST /api/plan plans user tasks", async () => {
  const r = await fetch(`${baseUrl}/api/plan`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ building: "Mine", tasks: [
      { id: "W1", system: "water", periodicityMonths: 6, monthsSinceLast: 7 },
    ] }),
  });
  assert.equal(r.status, 200);
  const d = await r.json();
  assert.equal(d.tasks[0].status, "overdue");
  assert.equal(d.tasks[0].dueInMonths, -1);
});

test("POST /api/plan rejects invalid JSON and invalid tasks", async () => {
  const bad = await fetch(`${baseUrl}/api/plan`, { method: "POST", body: "{nope" });
  assert.equal(bad.status, 400);
  const bad2 = await fetch(`${baseUrl}/api/plan`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ tasks: [{ id: "Z", system: "water", periodicityMonths: -1, monthsSinceLast: 1 }] }),
  });
  assert.equal(bad2.status, 400);
});

test("GET / serves the trilingual checklist page; unknown route 404s", async () => {
  const r = await fetch(`${baseUrl}/`);
  assert.equal(r.status, 200);
  const html = await r.text();
  assert.ok(html.includes("ARA 1081"));
  assert.ok(html.includes('data-lang="en"') && html.includes('data-lang="pt"') && html.includes('data-lang="es"'));
  assert.ok(html.includes("data-done") || html.includes("checkbox"));
  const nf = await fetch(`${baseUrl}/nope`);
  assert.equal(nf.status, 404);
});
