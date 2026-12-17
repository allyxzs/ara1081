// pagina.ts — trilingual building-guide page (EN default, PT, ES).
// Every UI string comes from DICIONARIOS; all three languages share the
// exact same key set (enforced by tests/i18n.test.ts). Preference is
// saved in localStorage; English is the default with no saved choice.
// Hero: interactive preventive-maintenance checklist grouped in plan
// order — tick tasks done, watch progress, overdue rows stand out.

export const DICIONARIOS = {
  en: {
    title: "Building Guide",
    subtitle: "Preventive maintenance by system and periodicity: what is on time, what is due soon and what is already overdue.",
    pill: "Maintenance checklist · local only",
    onTime: "On time",
    tasks: "Tasks tracked",
    systems: "Systems",
    overdue: "Overdue",
    checklist: "Maintenance checklist",
    checklistHint: "In action-plan order, most urgent first. Tick a task when it is done; progress updates as you go.",
    progress: "Checklist progress",
    done: "done",
    reset: "Reset checklist",
    filterAll: "All", filterOverdue: "Overdue", filterDueSoon: "Due soon", filterOk: "On time",
    every: "every", months: "months", lastAgo: "last done", ago: "months ago",
    dueIn: "due in", overdueBy: "overdue by",
    priority: "Priority",
    pri_urgent: "Urgent", pri_high: "High", pri_medium: "Medium", pri_low: "Low",
    st_ok: "On time", st_dueSoon: "Due soon", st_overdue: "Overdue",
    sys_elevator: "Elevator", sys_water: "Water tank", sys_fire: "Fire safety",
    sys_facade: "Facade", sys_electrical: "Electrical", sys_lightning: "Lightning protection",
    sys_gas: "Gas", sys_roof: "Roof", sys_plumbing: "Plumbing", sys_pool: "Pool",
    sys_garage: "Garage", sys_cleaning: "Cleaning",
    task_T01: "Elevator preventive maintenance",
    task_T02: "Clean and disinfect the water tank",
    task_T03: "Inspect and recharge extinguishers",
    task_T04: "Test fire alarm and emergency lighting",
    task_T05: "Inspect facade and sealant joints",
    task_T06: "Thermography of electrical panels",
    task_T07: "Inspect lightning protection (SPDA)",
    task_T08: "Leak-test the gas network",
    task_T09: "Inspect roof, gutters and waterproofing",
    task_T10: "Inspect pumps and pressure vessels",
    task_T11: "Service pool filtration and dosing",
    task_T12: "Service garage gates and ventilation",
    summary: "Building summary",
    nextDue: "Next due", mostOverdue: "Most overdue", overdueCost: "Overdue estimated cost",
    recommendations: "Recommended next steps",
    rec_safety: "Overdue safety-critical work first (elevator, fire, gas).",
    rec_schedule: "Schedule every overdue task and record the new dates.",
    rec_book: "Book the tasks due within a month before they slip.",
    rec_allOnTime: "Everything is on time — keep the rhythm.",
    rec_record: "Record every service: date, provider and invoice.",
    addTitle: "Check one of your own tasks",
    addHint: "Pick a system, its periodicity and how long ago it was last done; nothing leaves this machine.",
    fSystem: "System", fPeriodicity: "Periodicity (months)", fSince: "Months since last done",
    fCriticality: "Criticality (1–5, optional)",
    evaluate: "Evaluate task",
    result: "Result",
    error: "Could not evaluate. Check the values and try again.",
    loading: "Loading the demo building…",
    noTasks: "No tasks in this filter.",
    limits: "Honest limits: this guide only reasons over the schedule you provide, with typical periodicities as guidance. It does not replace the building manager (síndico), licensed engineering, the building manual, manufacturers' instructions or official codes and inspections. The demo building is fictional.",
    footer: "ARA 1081 · runs only on 127.0.0.1 · no account, no telemetry, no external network.",
  },
  pt: {
    title: "Guia de Prédios",
    subtitle: "Manutenção preventiva por sistema e periodicidade: o que está em dia, o que vence em breve e o que já venceu.",
    pill: "Checklist de manutenção · só local",
    onTime: "Em dia",
    tasks: "Tarefas acompanhadas",
    systems: "Sistemas",
    overdue: "Vencidas",
    checklist: "Checklist de manutenção",
    checklistHint: "Na ordem do plano de ação, mais urgente primeiro. Marque a tarefa quando estiver feita; o progresso atualiza na hora.",
    progress: "Progresso do checklist",
    done: "feitas",
    reset: "Reiniciar checklist",
    filterAll: "Todas", filterOverdue: "Vencidas", filterDueSoon: "Vencem em breve", filterOk: "Em dia",
    every: "a cada", months: "meses", lastAgo: "última vez há", ago: "meses",
    dueIn: "vence em", overdueBy: "vencida há",
    priority: "Prioridade",
    pri_urgent: "Urgente", pri_high: "Alta", pri_medium: "Média", pri_low: "Baixa",
    st_ok: "Em dia", st_dueSoon: "Vence em breve", st_overdue: "Vencida",
    sys_elevator: "Elevador", sys_water: "Caixa d'água", sys_fire: "Segurança contra incêndio",
    sys_facade: "Fachada", sys_electrical: "Elétrica", sys_lightning: "Para-raios (SPDA)",
    sys_gas: "Gás", sys_roof: "Telhado", sys_plumbing: "Hidráulica", sys_pool: "Piscina",
    sys_garage: "Garagem", sys_cleaning: "Limpeza",
    task_T01: "Manutenção preventiva do elevador",
    task_T02: "Limpar e desinfetar a caixa d'água",
    task_T03: "Inspecionar e recarregar os extintores",
    task_T04: "Testar alarme de incêndio e iluminação de emergência",
    task_T05: "Inspecionar fachada e juntas de vedação",
    task_T06: "Termografia dos quadros elétricos",
    task_T07: "Inspecionar o para-raios (SPDA)",
    task_T08: "Testar vazamentos na rede de gás",
    task_T09: "Inspecionar telhado, calhas e impermeabilização",
    task_T10: "Inspecionar bombas e vasos de pressão",
    task_T11: "Revisar filtração e dosagem da piscina",
    task_T12: "Revisar portões e ventilação da garagem",
    summary: "Resumo do prédio",
    nextDue: "Próxima a vencer", mostOverdue: "Mais vencida", overdueCost: "Custo estimado das vencidas",
    recommendations: "Próximos passos recomendados",
    rec_safety: "Primeiro o trabalho crítico de segurança vencido (elevador, incêndio, gás).",
    rec_schedule: "Agende todas as tarefas vencidas e registre as novas datas.",
    rec_book: "Reserve as tarefas que vencem em até um mês antes que atrasem.",
    rec_allOnTime: "Tudo em dia — mantenha o ritmo.",
    rec_record: "Registre cada serviço: data, prestador e nota.",
    addTitle: "Confira uma tarefa sua",
    addHint: "Escolha o sistema, a periodicidade e há quanto tempo foi feita; nada sai desta máquina.",
    fSystem: "Sistema", fPeriodicity: "Periodicidade (meses)", fSince: "Meses desde a última vez",
    fCriticality: "Criticidade (1–5, opcional)",
    evaluate: "Avaliar tarefa",
    result: "Resultado",
    error: "Não foi possível avaliar. Confira os valores e tente de novo.",
    loading: "Carregando o prédio da demo…",
    noTasks: "Nenhuma tarefa neste filtro.",
    limits: "Limites honestos: este guia só raciocina sobre o cronograma que você fornece, com periodicidades típicas como orientação. Não substitui o síndico, a engenharia habilitada, o manual do prédio, as instruções dos fabricantes nem normas e vistorias oficiais. O prédio da demo é fictício.",
    footer: "ARA 1081 · roda só em 127.0.0.1 · sem conta, sem telemetria, sem rede externa.",
  },
  es: {
    title: "Guía de Edificios",
    subtitle: "Mantenimiento preventivo por sistema y periodicidad: qué está al día, qué vence pronto y qué ya venció.",
    pill: "Lista de mantenimiento · solo local",
    onTime: "Al día",
    tasks: "Tareas seguidas",
    systems: "Sistemas",
    overdue: "Vencidas",
    checklist: "Lista de mantenimiento",
    checklistHint: "En orden del plan de acción, lo más urgente primero. Marca una tarea cuando esté hecha; el progreso se actualiza al instante.",
    progress: "Progreso de la lista",
    done: "hechas",
    reset: "Reiniciar lista",
    filterAll: "Todas", filterOverdue: "Vencidas", filterDueSoon: "Vencen pronto", filterOk: "Al día",
    every: "cada", months: "meses", lastAgo: "última vez hace", ago: "meses",
    dueIn: "vence en", overdueBy: "vencida hace",
    priority: "Prioridad",
    pri_urgent: "Urgente", pri_high: "Alta", pri_medium: "Media", pri_low: "Baja",
    st_ok: "Al día", st_dueSoon: "Vence pronto", st_overdue: "Vencida",
    sys_elevator: "Ascensor", sys_water: "Depósito de agua", sys_fire: "Seguridad contra incendios",
    sys_facade: "Fachada", sys_electrical: "Electricidad", sys_lightning: "Pararrayos",
    sys_gas: "Gas", sys_roof: "Tejado", sys_plumbing: "Fontanería", sys_pool: "Piscina",
    sys_garage: "Garaje", sys_cleaning: "Limpieza",
    task_T01: "Mantenimiento preventivo del ascensor",
    task_T02: "Limpiar y desinfectar el depósito de agua",
    task_T03: "Inspeccionar y recargar los extintores",
    task_T04: "Probar la alarma de incendios y la luz de emergencia",
    task_T05: "Inspeccionar la fachada y las juntas de sellado",
    task_T06: "Termografía de los cuadros eléctricos",
    task_T07: "Inspeccionar el pararrayos",
    task_T08: "Probar fugas en la red de gas",
    task_T09: "Inspeccionar tejado, canalones e impermeabilización",
    task_T10: "Inspeccionar bombas y recipientes a presión",
    task_T11: "Revisar la filtración y dosificación de la piscina",
    task_T12: "Revisar puertas y ventilación del garaje",
    summary: "Resumen del edificio",
    nextDue: "Próxima en vencer", mostOverdue: "Más vencida", overdueCost: "Coste estimado de las vencidas",
    recommendations: "Próximos pasos recomendados",
    rec_safety: "Primero el trabajo crítico de seguridad vencido (ascensor, incendios, gas).",
    rec_schedule: "Programa todas las tareas vencidas y registra las nuevas fechas.",
    rec_book: "Reserva las tareas que vencen en un mes antes de que se atrasen.",
    rec_allOnTime: "Todo al día: mantén el ritmo.",
    rec_record: "Registra cada servicio: fecha, proveedor y factura.",
    addTitle: "Comprueba una tarea tuya",
    addHint: "Elige el sistema, su periodicidad y hace cuánto se hizo; nada sale de esta máquina.",
    fSystem: "Sistema", fPeriodicity: "Periodicidad (meses)", fSince: "Meses desde la última vez",
    fCriticality: "Criticidad (1–5, opcional)",
    evaluate: "Evaluar tarea",
    result: "Resultado",
    error: "No se pudo evaluar. Revisa los valores e inténtalo de nuevo.",
    loading: "Cargando el edificio de la demo…",
    noTasks: "Sin tareas en este filtro.",
    limits: "Límites honestos: esta guía solo razona sobre el cronograma que tú proporcionas, con periodicidades típicas como orientación. No reemplaza al administrador del edificio, la ingeniería habilitada, el manual del edificio, las instrucciones de los fabricantes ni las normas e inspecciones oficiales. El edificio de la demo es ficticio.",
    footer: "ARA 1081 · funciona solo en 127.0.0.1 · sin cuenta, sin telemetría, sin red externa.",
  },
} as const;

export type Idioma = keyof typeof DICIONARIOS;

export function paginaHtml(): string {
  const i18nJson = JSON.stringify(DICIONARIOS).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1081 · Building Guide</title>
<style>
:root{--bg:#04110f;--panel:rgba(13,38,35,.74);--panel2:rgba(17,50,46,.6);--line:#155e56;--teal:#2dd4bf;--teal2:#0d9488;--text:#ccfbf1;--muted:#8fc7bd;--red:#f87171;--yellow:#facc15}
*{box-sizing:border-box}body{margin:0;background:radial-gradient(900px 500px at 88% -10%,#0f3d38 0,transparent 60%),radial-gradient(700px 460px at -12% 35%,#0a2e2a 0,transparent 55%),var(--bg);color:var(--text);font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
.wrap{max-width:1120px;margin:0 auto;padding:22px 18px 40px}
header{display:flex;flex-wrap:wrap;gap:18px;align-items:flex-end;justify-content:space-between}
.brand{display:flex;gap:18px;align-items:center;min-width:min(100%,340px);flex:1}
.bldg{flex:0 0 62px;height:92px;border:2px solid var(--teal);border-radius:10px 10px 4px 4px;position:relative;background:linear-gradient(180deg,rgba(45,212,191,.16),rgba(45,212,191,.02));box-shadow:0 0 26px rgba(45,212,191,.3)}
.bldg:before{content:"";position:absolute;inset:10px 9px 26px;background:repeating-linear-gradient(0deg,transparent 0 9px,rgba(45,212,191,.55) 9px 15px),repeating-linear-gradient(90deg,transparent 0 8px,rgba(45,212,191,.55) 8px 14px)}
.bldg:after{content:"";position:absolute;left:50%;bottom:0;width:14px;height:22px;transform:translateX(-50%);background:var(--teal);border-radius:4px 4px 0 0}
h1{margin:0;font-size:clamp(28px,5vw,44px);letter-spacing:-.02em}h1 .n{color:var(--teal)}
.sub{color:var(--muted);max-width:620px;margin:6px 0 0;line-height:1.45}
.pill{display:inline-block;margin-top:10px;padding:4px 12px;border:1px solid var(--line);border-radius:999px;color:var(--teal);font-size:12.5px;background:var(--panel)}
.langs{display:flex;gap:6px;background:var(--panel);border:1px solid var(--line);border-radius:999px;padding:5px}
.langs button{border:0;background:transparent;color:var(--muted);padding:7px 16px;border-radius:999px;font-weight:700;cursor:pointer;font-size:14px}
.langs button.on{background:var(--teal);color:#04211d}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:14px;margin:24px 0}
.stat{background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:16px 18px;backdrop-filter:blur(8px)}
.stat .v{font-size:38px;font-weight:800;color:var(--teal);line-height:1}
.stat.alert .v{color:var(--red)}
.stat .k{color:var(--muted);font-size:13px;margin-top:6px}
h2{font-size:20px;margin:26px 0 6px}.hint{color:var(--muted);margin:0 0 14px;line-height:1.45}
.progwrap{background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:16px 18px;margin-bottom:14px}
.progtop{display:flex;flex-wrap:wrap;gap:8px 16px;justify-content:space-between;align-items:baseline}
.progtop .big{font-size:34px;font-weight:850;color:var(--teal)}
.meter{height:12px;border-radius:99px;background:#07211e;margin-top:10px;overflow:hidden}
.meter i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--teal2),var(--teal));transition:width .35s}
.filters{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px}
.filters button{border:1px solid var(--line);background:var(--panel);color:var(--muted);padding:8px 16px;border-radius:999px;font-weight:700;cursor:pointer;font-size:13.5px}
.filters button.on{background:var(--teal);color:#04211d;border-color:var(--teal)}
.rows{display:flex;flex-direction:column;gap:10px}
.row{display:flex;flex-wrap:wrap;gap:12px 16px;align-items:center;background:linear-gradient(160deg,var(--panel2),var(--panel));border:1px solid var(--line);border-left:6px solid var(--teal);border-radius:18px;padding:14px 16px}
.row.due-soon{border-left-color:var(--yellow)}
.row.overdue{border-left-color:var(--red);box-shadow:0 0 0 1px rgba(248,113,113,.35),0 0 22px rgba(248,113,113,.12)}
.row.done{opacity:.55}.row.done .tname{text-decoration:line-through}
.row input[type=checkbox]{width:24px;height:24px;accent-color:var(--teal);flex:0 0 auto;cursor:pointer}
.row .main{flex:1;min-width:min(100%,240px)}
.sys{color:var(--teal);font-weight:800;font-size:11.5px;letter-spacing:.12em;text-transform:uppercase}
.tname{font-size:17px;font-weight:750;margin:2px 0;overflow-wrap:anywhere}
.meta{color:var(--muted);font-size:13px;line-height:1.5}
.clock{flex:0 1 190px;min-width:min(100%,150px)}
.clock .meter{height:8px;margin:0 0 5px}
.clock .meter i{background:var(--teal)}.row.due-soon .clock .meter i{background:var(--yellow)}.row.overdue .clock .meter i{background:var(--red)}
.badge{display:inline-block;padding:4px 11px;border-radius:999px;font-size:12px;font-weight:800;border:1px solid var(--line);white-space:nowrap}
.b-ok{color:var(--teal)}.b-due-soon{color:var(--yellow)}.b-overdue{color:var(--red)}
.panel{background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:18px}
.rows2{color:var(--muted);font-size:15px;line-height:1.7}.rows2 b{color:var(--text);float:right}
ul.rec{margin:8px 0;padding-left:20px;line-height:1.6}
form{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:12px}
label{font-size:13px;color:var(--muted);display:flex;flex-direction:column;gap:5px}
input,select{background:#06201c;border:1px solid var(--line);border-radius:12px;color:var(--text);padding:10px 12px;font-size:15px;width:100%}
.btn{background:var(--teal);color:#04211d;border:0;border-radius:999px;padding:11px 22px;font-weight:800;cursor:pointer;font-size:15px}
.btn.ghost{background:transparent;color:var(--teal);border:1px solid var(--teal2);padding:8px 18px;font-size:13.5px}
#result{margin-top:14px;white-space:pre-wrap;line-height:1.55}
.muted{color:var(--muted)}footer{margin-top:30px;color:var(--muted);font-size:13px;line-height:1.6}
</style>
</head>
<body>
<div class="wrap">
<header>
  <div class="brand"><div class="bldg" aria-hidden="true"></div>
    <div><h1><span class="n">ARA 1081</span> · <span data-i18n="title"></span></h1>
    <p class="sub" data-i18n="subtitle"></p>
    <span class="pill" data-i18n="pill"></span></div>
  </div>
  <nav class="langs" aria-label="Language">
    <button type="button" data-lang="en">EN</button>
    <button type="button" data-lang="pt">PT</button>
    <button type="button" data-lang="es">ES</button>
  </nav>
</header>

<section class="stats" id="stats"></section>

<h2 data-i18n="checklist"></h2>
<p class="hint" data-i18n="checklistHint"></p>
<div class="progwrap">
  <div class="progtop"><span data-i18n="progress"></span>
    <span><span class="big" id="progPct">0%</span> <span class="muted" id="progCount"></span></span>
    <button class="btn ghost" id="reset" type="button" data-i18n="reset"></button></div>
  <div class="meter"><i id="progBar" style="width:0%"></i></div>
</div>
<div class="filters" id="filters">
  <button type="button" data-filter="all" data-i18n="filterAll"></button>
  <button type="button" data-filter="overdue" data-i18n="filterOverdue"></button>
  <button type="button" data-filter="due-soon" data-i18n="filterDueSoon"></button>
  <button type="button" data-filter="ok" data-i18n="filterOk"></button>
</div>
<div class="rows" id="rows"><p class="muted" data-i18n="loading"></p></div>

<h2 data-i18n="summary"></h2>
<div class="panel" id="summary"></div>

<h2 data-i18n="addTitle"></h2>
<div class="panel">
  <p class="muted" data-i18n="addHint"></p>
  <form id="form">
    <label><span data-i18n="fSystem"></span>
      <select id="f-system">
        <option value="elevator">elevator</option><option value="water">water</option>
        <option value="fire">fire</option><option value="facade">facade</option>
        <option value="electrical">electrical</option><option value="lightning">lightning</option>
        <option value="gas">gas</option><option value="roof">roof</option>
        <option value="plumbing">plumbing</option><option value="pool">pool</option>
        <option value="garage">garage</option><option value="cleaning">cleaning</option>
      </select></label>
    <label><span data-i18n="fPeriodicity"></span><input id="f-period" type="number" step="any" value="6"></label>
    <label><span data-i18n="fSince"></span><input id="f-since" type="number" step="any" value="7"></label>
    <label><span data-i18n="fCriticality"></span><input id="f-crit" type="number" step="1" min="1" max="5" placeholder="—"></label>
    <label><span>&nbsp;</span><button class="btn" type="submit" data-i18n="evaluate"></button></label>
  </form>
  <div id="result" aria-live="polite"></div>
</div>

<footer><p data-i18n="limits"></p><p data-i18n="footer"></p></footer>
</div>
<script id="i18n-data" type="application/json">${i18nJson}</script>
<script>
var I18N = JSON.parse(document.getElementById("i18n-data").textContent);
var lang = localStorage.getItem("ara1081-lang") || "en";
if (!I18N[lang]) lang = "en";
var demo = null;
var filter = "all";
var doneSet = {};
try { doneSet = JSON.parse(localStorage.getItem("ara1081-done") || "{}"); } catch (e) { doneSet = {}; }
function t(k){ return I18N[lang][k] || k; }
function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
var REC = {"safety-overdue-first":"rec_safety","schedule-overdue":"rec_schedule","book-due-soon":"rec_book","all-on-time":"rec_allOnTime","record-every-service":"rec_record"};
var ST = {"ok":"st_ok","due-soon":"st_dueSoon","overdue":"st_overdue"};
function taskName(task){ var k = "task_" + task.id; return I18N[lang][k] || task.task; }
function sysName(s){ var k = "sys_" + s; return I18N[lang][k] || s; }
function dueText(task){
  if (task.status === "overdue") return t("overdueBy") + " " + Math.abs(task.dueInMonths) + " " + t("months");
  return t("dueIn") + " " + task.dueInMonths + " " + t("months");
}
function render(){
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.title = "ARA 1081 · " + t("title");
  document.querySelectorAll("[data-i18n]").forEach(function(el){ el.textContent = t(el.getAttribute("data-i18n")); });
  document.querySelectorAll("[data-lang]").forEach(function(b){ b.classList.toggle("on", b.getAttribute("data-lang") === lang); });
  document.querySelectorAll("#f-system option").forEach(function(o){ o.textContent = sysName(o.value); });
  document.querySelectorAll("[data-filter]").forEach(function(b){ b.classList.toggle("on", b.getAttribute("data-filter") === filter); });
  if (!demo) return;
  var s = demo.summary;
  document.getElementById("stats").innerHTML =
    stat(s.onTimePct + "%", t("onTime"), "") +
    stat(s.taskCount, t("tasks"), "") +
    stat(s.systemCount, t("systems"), "") +
    stat(s.counts.overdue, t("overdue"), s.counts.overdue ? " alert" : "");
  var total = demo.plan.length;
  var doneCount = demo.plan.filter(function(x){ return doneSet[x.id]; }).length;
  var pct = total ? Math.round(doneCount / total * 100) : 0;
  document.getElementById("progPct").textContent = pct + "%";
  document.getElementById("progCount").textContent = doneCount + "/" + total + " " + t("done");
  document.getElementById("progBar").style.width = pct + "%";
  var visible = demo.plan.filter(function(x){ return filter === "all" || x.status === filter; });
  document.getElementById("rows").innerHTML = visible.length ? visible.map(function(x){
    var w = Math.min(100, Math.round(x.elapsedRatio * 100));
    return '<div class="row ' + x.status + (doneSet[x.id] ? " done" : "") + '">' +
      '<input type="checkbox" data-done="' + esc(x.id) + '"' + (doneSet[x.id] ? " checked" : "") + ' aria-label="' + esc(taskName(x)) + '">' +
      '<div class="main"><div class="sys">' + esc(sysName(x.system)) + ' · ' + esc(x.id) + '</div>' +
      '<div class="tname">' + esc(taskName(x)) + '</div>' +
      '<div class="meta">' + t("every") + ' ' + x.periodicityMonths + ' ' + t("months") + ' · ' +
      t("lastAgo") + ' ' + x.monthsSinceLast + ' ' + t("ago") + ' · ' + dueText(x) + '</div></div>' +
      '<div class="clock"><div class="meter"><i style="width:' + w + '%"></i></div>' +
      '<div class="meta">' + t("priority") + ': ' + t("pri_" + x.priority) + ' (' + x.priorityScore + ')</div></div>' +
      '<span class="badge b-' + x.status + '">' + t(ST[x.status]) + '</span></div>';
  }).join("") : '<p class="muted">' + t("noTasks") + '</p>';
  document.querySelectorAll("[data-done]").forEach(function(cb){
    cb.addEventListener("change", function(){
      if (cb.checked) doneSet[cb.getAttribute("data-done")] = true;
      else delete doneSet[cb.getAttribute("data-done")];
      localStorage.setItem("ara1081-done", JSON.stringify(doneSet));
      render();
    });
  });
  var byId = {};
  demo.tasks.forEach(function(x){ byId[x.id] = x; });
  document.getElementById("summary").innerHTML =
    '<div class="rows2">' + esc(s.building) + ' · ' + esc(s.referenceDate) + '<br>' +
    t("nextDue") + ' <b>' + (s.nextDueId ? esc(taskName(byId[s.nextDueId])) : "—") + '</b><br>' +
    t("mostOverdue") + ' <b>' + (s.mostOverdueId ? esc(taskName(byId[s.mostOverdueId])) : "—") + '</b><br>' +
    t("overdueCost") + ' <b>' + s.overdueCost + '</b></div>' +
    '<h3>' + t("recommendations") + '</h3><ul class="rec">' +
    s.recommendations.map(function(r){ return '<li>' + t(REC[r] || r) + '</li>'; }).join("") + '</ul>';
}
function stat(v, k, cls){ return '<div class="stat' + cls + '"><div class="v">' + v + '</div><div class="k">' + k + '</div></div>'; }
document.querySelectorAll("[data-lang]").forEach(function(b){
  b.addEventListener("click", function(){ lang = b.getAttribute("data-lang"); localStorage.setItem("ara1081-lang", lang); render(); });
});
document.querySelectorAll("[data-filter]").forEach(function(b){
  b.addEventListener("click", function(){ filter = b.getAttribute("data-filter"); render(); });
});
document.getElementById("reset").addEventListener("click", function(){
  doneSet = {}; localStorage.setItem("ara1081-done", "{}"); render();
});
document.getElementById("form").addEventListener("submit", function(ev){
  ev.preventDefault();
  var task = { id: "X1", system: document.getElementById("f-system").value,
    periodicityMonths: parseFloat(document.getElementById("f-period").value),
    monthsSinceLast: parseFloat(document.getElementById("f-since").value) };
  var crit = document.getElementById("f-crit").value;
  if (crit !== "") task.criticality = parseInt(crit, 10);
  fetch("/api/plan", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ tasks: [task] }) })
    .then(function(r){ return r.json().then(function(d){ if (!r.ok) throw new Error(d.error || "error"); return d; }); })
    .then(function(d){
      var x = d.tasks[0];
      document.getElementById("result").textContent =
        t("result") + ": " + sysName(x.system) + " — " + t(ST[x.status]) + " · " + dueText(x) +
        " · " + t("priority") + ": " + t("pri_" + x.priority) + " (" + x.priorityScore + ")";
    })
    .catch(function(){ document.getElementById("result").textContent = t("error"); });
});
render();
fetch("/api/demo").then(function(r){ return r.json(); }).then(function(d){ demo = d; render(); })
  .catch(function(){ document.getElementById("rows").innerHTML = '<p class="muted">' + t("error") + '</p>'; });
</script>
</body>
</html>
`;
}
