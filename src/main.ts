// main.ts — CLI of ARA 1081 Building Guide (Guia de Prédios).
//
//   bin/ara1081 demo [--json]
//   bin/ara1081 plan exemplo/predio.json [--json]
//   bin/ara1081 catalog
//   bin/ara1081 grafico [file.svg]
//   bin/ara1081 serve [--porta 10810]
//   bin/ara1081 --version

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { planejar, ErroPredio, CATALOGO } from "./predio.ts";
import { executarDemo, relatorioDemo } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1081 · Building Guide ${VERSAO}
A preventive-maintenance guide for your building — local and private.

Give it maintenance tasks by system (elevator, water tank, extinguishers,
facade, electrical, ...) with a periodicity in months and how many months
ago each was last done. It returns status (ok / due soon / overdue), a
priority score and an ordered action plan. It inspects nothing and knows
no local code: it reasons over the schedule you give it and does not
replace the building manager, licensed engineering or official rules.

Usage:
  ./bin/ara1081 demo                      offline demo (fictional building)
  ./bin/ara1081 demo --json               the same demo as JSON
  ./bin/ara1081 plan exemplo/predio.json  plan from a JSON file
  ./bin/ara1081 plan file.json --json     full plan as JSON
  ./bin/ara1081 catalog                   suggested systems/periodicities
  ./bin/ara1081 grafico                   print assets/grafico.svg
  ./bin/ara1081 grafico out.svg           write the chart to out.svg
  ./bin/ara1081 serve                     guide at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1081 --version                 version
  ./bin/ara1081 help                      this help

Input JSON: {"building":"...","tasks":[...]} or a bare task array.
Each task: id, system, periodicityMonths, monthsSinceLast, and
optionally task, criticality (1-5) and estimatedCost.
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1081 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = executarDemo();
      console.log(rest.includes("--json") ? JSON.stringify(demo, null, 2) : relatorioDemo(demo).trimEnd());
    } else if (cmd === "plan" || cmd === "planejar") {
      const file = rest.find((a) => !a.startsWith("--"));
      if (!file) throw new ErroPredio("usage: ara1081 plan <building.json> [--json]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroPredio(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const plano = planejar(parsed);
      console.log(rest.includes("--json") ? JSON.stringify(plano, null, 2) : relatorioDemo(plano, `plan of ${file}`).trimEnd());
    } else if (cmd === "catalog" || cmd === "catalogo") {
      console.log("Suggested starting catalogue (guidance only — check the manual and local rules):");
      for (const c of CATALOGO)
        console.log(`  ${c.system.padEnd(11)} every ${String(c.periodicityMonths).padStart(2)} mo  ${c.task}`);
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroPredio("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
