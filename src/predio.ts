// predio.ts — core of ARA 1081 Building Guide (Guia de Prédios).
//
// Preventive-maintenance planning for a building: each task belongs to a
// system (elevator, water tank, extinguishers, facade, electrical, ...),
// repeats every `periodicityMonths` and was last done
// `monthsSinceLast` months ago. From those two numbers the guide derives
// status (ok / due-soon / overdue), a transparent priority score and an
// ordered action plan. It inspects nothing and knows no local code: it
// reasons only over the schedule you give it.

export class ErroPredio extends Error {}

export type Status = "ok" | "due-soon" | "overdue";
export type Prioridade = "urgent" | "high" | "medium" | "low";

export interface TarefaEntrada {
  id: string;
  system: string;
  task?: string;
  periodicityMonths: number;
  monthsSinceLast: number;
  /** 1 (cosmetic) .. 5 (life-safety). Defaults from the system table. */
  criticality?: number;
  estimatedCost?: number;
}

export interface TarefaAvaliada {
  id: string;
  system: string;
  task: string;
  periodicityMonths: number;
  monthsSinceLast: number;
  criticality: number;
  estimatedCost: number | null;
  dueInMonths: number;
  elapsedRatio: number;
  status: Status;
  priorityScore: number;
  priority: Prioridade;
}

export interface Resumo {
  building: string;
  referenceDate: string;
  taskCount: number;
  systemCount: number;
  counts: Record<Status, number>;
  onTimePct: number;
  overdueCost: number;
  nextDueId: string | null;
  mostOverdueId: string | null;
  bySystem: { system: string; tasks: number; overdue: number; dueSoon: number }[];
  recommendations: string[];
}

export interface Plano {
  building: string;
  referenceDate: string;
  tasks: TarefaAvaliada[];
  plan: TarefaAvaliada[];
  summary: Resumo;
}

/** Default criticality per known system (1 cosmetic .. 5 life-safety). */
export const CRITICIDADE_PADRAO: Record<string, number> = {
  elevator: 5, fire: 5, gas: 5, lightning: 4, electrical: 4,
  water: 4, facade: 3, roof: 3, plumbing: 3, pool: 3,
  garage: 2, cleaning: 1,
};

/** Suggested starting catalogue: typical systems and periodicities.
 *  Guidance only — always check the manufacturer, the building manual
 *  and the rules that apply where the building stands. */
export const CATALOGO: { system: string; task: string; periodicityMonths: number }[] = [
  { system: "elevator", task: "Elevator preventive maintenance", periodicityMonths: 1 },
  { system: "water", task: "Clean and disinfect the water tank", periodicityMonths: 6 },
  { system: "fire", task: "Inspect and recharge extinguishers", periodicityMonths: 12 },
  { system: "fire", task: "Test fire alarm and emergency lighting", periodicityMonths: 3 },
  { system: "facade", task: "Inspect facade and sealant joints", periodicityMonths: 36 },
  { system: "electrical", task: "Thermography of electrical panels", periodicityMonths: 12 },
  { system: "lightning", task: "Inspect lightning protection (SPDA)", periodicityMonths: 12 },
  { system: "gas", task: "Leak-test the gas network", periodicityMonths: 12 },
  { system: "roof", task: "Inspect roof, gutters and waterproofing", periodicityMonths: 6 },
  { system: "plumbing", task: "Inspect pumps and pressure vessels", periodicityMonths: 6 },
  { system: "pool", task: "Service pool filtration and dosing", periodicityMonths: 3 },
  { system: "garage", task: "Service garage gates and ventilation", periodicityMonths: 6 },
];

const round2 = (v: number) => Math.round(v * 100) / 100;

function numero(v: unknown, campo: string, id: string): number {
  if (typeof v !== "number" || !Number.isFinite(v))
    throw new ErroPredio(`task ${id}: ${campo} must be a finite number`);
  return v;
}

export function avaliarTarefa(t: TarefaEntrada): TarefaAvaliada {
  if (!t || typeof t !== "object") throw new ErroPredio("each task must be an object");
  const id = String(t.id ?? "").trim();
  if (!id) throw new ErroPredio("each task needs a non-empty id");
  const system = String(t.system ?? "").trim().toLowerCase();
  if (!system) throw new ErroPredio(`task ${id}: system is required`);
  const periodicity = numero(t.periodicityMonths, "periodicityMonths", id);
  if (periodicity <= 0 || periodicity > 120)
    throw new ErroPredio(`task ${id}: periodicityMonths must be in (0, 120]`);
  const since = numero(t.monthsSinceLast, "monthsSinceLast", id);
  if (since < 0 || since > 600)
    throw new ErroPredio(`task ${id}: monthsSinceLast must be in [0, 600]`);
  let criticality = CRITICIDADE_PADRAO[system] ?? 3;
  if (t.criticality !== undefined) {
    criticality = numero(t.criticality, "criticality", id);
    if (!Number.isInteger(criticality) || criticality < 1 || criticality > 5)
      throw new ErroPredio(`task ${id}: criticality must be an integer 1..5`);
  }
  let estimatedCost: number | null = null;
  if (t.estimatedCost !== undefined) {
    estimatedCost = numero(t.estimatedCost, "estimatedCost", id);
    if (estimatedCost < 0) throw new ErroPredio(`task ${id}: estimatedCost must be >= 0`);
  }
  const dueIn = round2(periodicity - since);
  const ratio = round2(since / periodicity);
  const status: Status = dueIn < 0 ? "overdue" : dueIn <= 1 ? "due-soon" : "ok";
  // Priority: how far past (or near) the deadline, weighted by how much
  // the system matters. Overdue life-safety work dominates the plan.
  const urgency = status === "overdue" ? 60 + Math.min(25, -dueIn * 2)
    : status === "due-soon" ? 35 + (1 - Math.max(0, dueIn)) * 10
    : Math.max(0, 20 - dueIn * 2);
  const priorityScore = round2(Math.min(100, urgency + criticality * 3));
  const priority: Prioridade = priorityScore >= 75 ? "urgent"
    : priorityScore >= 50 ? "high" : priorityScore >= 30 ? "medium" : "low";
  return {
    id, system,
    task: String(t.task ?? system).trim() || system,
    periodicityMonths: periodicity, monthsSinceLast: since,
    criticality, estimatedCost,
    dueInMonths: dueIn, elapsedRatio: ratio, status, priorityScore, priority,
  };
}

export function planejar(entrada: unknown, referenceDate = "2026-12-17"): Plano {
  let building = "Building";
  let lista: unknown;
  if (Array.isArray(entrada)) lista = entrada;
  else if (entrada && typeof entrada === "object") {
    const o = entrada as Record<string, unknown>;
    if (typeof o.building === "string" && o.building.trim()) building = o.building.trim();
    lista = o.tasks;
  }
  if (!Array.isArray(lista) || lista.length === 0)
    throw new ErroPredio('input must be an array of tasks or {"building":"...","tasks":[...]} with at least one task');
  if (lista.length > 500) throw new ErroPredio("at most 500 tasks per plan");
  const tasks = lista.map((t) => avaliarTarefa(t as TarefaEntrada));
  const seen = new Set<string>();
  for (const t of tasks) {
    if (seen.has(t.id)) throw new ErroPredio(`duplicate task id: ${t.id}`);
    seen.add(t.id);
  }
  const ordemStatus: Record<Status, number> = { overdue: 0, "due-soon": 1, ok: 2 };
  const plan = [...tasks].sort((a, b) =>
    ordemStatus[a.status] - ordemStatus[b.status] ||
    b.priorityScore - a.priorityScore ||
    a.dueInMonths - b.dueInMonths ||
    a.id.localeCompare(b.id));
  const counts: Record<Status, number> = { ok: 0, "due-soon": 0, overdue: 0 };
  for (const t of tasks) counts[t.status]++;
  const byMap = new Map<string, { system: string; tasks: number; overdue: number; dueSoon: number }>();
  for (const t of tasks) {
    const e = byMap.get(t.system) ?? { system: t.system, tasks: 0, overdue: 0, dueSoon: 0 };
    e.tasks++;
    if (t.status === "overdue") e.overdue++;
    if (t.status === "due-soon") e.dueSoon++;
    byMap.set(t.system, e);
  }
  const bySystem = [...byMap.values()].sort((a, b) =>
    b.overdue - a.overdue || b.dueSoon - a.dueSoon || a.system.localeCompare(b.system));
  const upcoming = tasks.filter((t) => t.status !== "overdue")
    .sort((a, b) => a.dueInMonths - b.dueInMonths || a.id.localeCompare(b.id))[0];
  const mostOverdue = tasks.filter((t) => t.status === "overdue")
    .sort((a, b) => a.dueInMonths - b.dueInMonths || a.id.localeCompare(b.id))[0];
  const recommendations: string[] = [];
  if (tasks.some((t) => t.status === "overdue" && t.criticality >= 4))
    recommendations.push("safety-overdue-first");
  if (counts.overdue > 0) recommendations.push("schedule-overdue");
  if (counts["due-soon"] > 0) recommendations.push("book-due-soon");
  if (counts.overdue === 0 && counts["due-soon"] === 0) recommendations.push("all-on-time");
  recommendations.push("record-every-service");
  const summary: Resumo = {
    building, referenceDate,
    taskCount: tasks.length,
    systemCount: byMap.size,
    counts,
    onTimePct: round2(((tasks.length - counts.overdue) / tasks.length) * 100),
    overdueCost: round2(tasks.filter((t) => t.status === "overdue")
      .reduce((s, t) => s + (t.estimatedCost ?? 0), 0)),
    nextDueId: upcoming?.id ?? null,
    mostOverdueId: mostOverdue?.id ?? null,
    bySystem, recommendations,
  };
  return { building, referenceDate, tasks, plan, summary };
}
