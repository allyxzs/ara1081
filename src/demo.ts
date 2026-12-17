// demo.ts — deterministic offline demo: one fictional building, fixed date.
import { planejar } from "./predio.ts";
import type { Plano, TarefaEntrada } from "./predio.ts";

export const DATA_REFERENCIA = "2026-12-17";
export const PREDIO_DEMO = "Residencial Horizonte (fictional)";

export const TAREFAS_DEMO: TarefaEntrada[] = [
  { id: "T01", system: "elevator", task: "Elevator preventive maintenance", periodicityMonths: 1, monthsSinceLast: 0.5, estimatedCost: 1800 },
  { id: "T02", system: "water", task: "Clean and disinfect the water tank", periodicityMonths: 6, monthsSinceLast: 7, estimatedCost: 2400 },
  { id: "T03", system: "fire", task: "Inspect and recharge extinguishers", periodicityMonths: 12, monthsSinceLast: 11, estimatedCost: 1500 },
  { id: "T04", system: "fire", task: "Test fire alarm and emergency lighting", periodicityMonths: 3, monthsSinceLast: 5, estimatedCost: 900 },
  { id: "T05", system: "facade", task: "Inspect facade and sealant joints", periodicityMonths: 36, monthsSinceLast: 20, estimatedCost: 12000 },
  { id: "T06", system: "electrical", task: "Thermography of electrical panels", periodicityMonths: 12, monthsSinceLast: 14, estimatedCost: 3200 },
  { id: "T07", system: "lightning", task: "Inspect lightning protection (SPDA)", periodicityMonths: 12, monthsSinceLast: 12, estimatedCost: 1100 },
  { id: "T08", system: "gas", task: "Leak-test the gas network", periodicityMonths: 12, monthsSinceLast: 4, estimatedCost: 800 },
  { id: "T09", system: "roof", task: "Inspect roof, gutters and waterproofing", periodicityMonths: 6, monthsSinceLast: 5.5, estimatedCost: 2000 },
  { id: "T10", system: "plumbing", task: "Inspect pumps and pressure vessels", periodicityMonths: 6, monthsSinceLast: 2, estimatedCost: 1300 },
  { id: "T11", system: "pool", task: "Service pool filtration and dosing", periodicityMonths: 3, monthsSinceLast: 1, estimatedCost: 700 },
  { id: "T12", system: "garage", task: "Service garage gates and ventilation", periodicityMonths: 6, monthsSinceLast: 9, estimatedCost: 1600 },
];

export function executarDemo(): Plano {
  return planejar({ building: PREDIO_DEMO, tasks: TAREFAS_DEMO }, DATA_REFERENCIA);
}

export function relatorioDemo(p: Plano = executarDemo(), titulo = "demo (fictional building)"): string {
  const s = p.summary;
  const lines = [
    `ARA 1081 Building Guide — ${titulo} (${s.referenceDate})`,
    `Building: ${s.building} · Tasks: ${s.taskCount} · Systems: ${s.systemCount} · On time: ${s.onTimePct}%`,
    `Status: ok ${s.counts.ok} · due soon ${s.counts["due-soon"]} · overdue ${s.counts.overdue} · overdue estimated cost ${s.overdueCost}`,
    "",
    "Action plan (most urgent first):",
    ...p.plan.map((t, i) =>
      `  ${String(i + 1).padStart(2)}. ${t.id} [${t.status}] ${t.system} — ${t.task} ` +
      `(every ${t.periodicityMonths} mo, last ${t.monthsSinceLast} mo ago, due in ${t.dueInMonths} mo, priority ${t.priority} ${t.priorityScore})`),
    "",
    `Next due: ${s.nextDueId ?? "—"} · Most overdue: ${s.mostOverdueId ?? "—"}`,
    `Recommendations: ${s.recommendations.join(", ")}`,
    "Note: schedule supplied by you (fictional in the demo) — this does",
    "not replace the building manager, licensed engineering, the",
    "building manual or official codes and inspections.",
  ];
  return lines.join("\n") + "\n";
}
