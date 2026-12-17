# ARA 1081 · Guia de Prédios

[English](README.md) · **Português** · [Español](README.es.md)

![Demo do ARA 1081 Guia de Prédios](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo do ARA 1081" width="96" align="left">

**Um checklist de manutenção preventiva para o seu prédio — por sistema
e periodicidade, com o que venceu impossível de ignorar, calculado
localmente a partir do cronograma que você fornece.**

O ARA 1081 (Building Guide) acompanha tarefas de manutenção dos
sistemas do prédio — elevador, caixa d'água, extintores e alarme de
incêndio, fachada, quadros elétricos, para-raios (SPDA), gás, telhado,
hidráulica, piscina, garagem. Dê a cada tarefa uma periodicidade em
meses e há quantos meses ela foi feita pela última vez, e ele devolve o
status (em dia / vence em breve / vencida), uma pontuação de prioridade
transparente que pesa primeiro os sistemas de segurança de vida, e um
plano de ação ordenado. Tudo roda na sua máquina: sem conta, sem
telemetria, sem rede externa, zero dependências (só a biblioteca padrão
do Node 22+).

<br clear="left">

![Página do checklist com as vencidas em destaque](assets/print.png)

## O que ele faz

- **Status por tarefa** — vencida quando o período passou, vence em
  breve quando o prazo está a até um mês, em dia nos demais casos; com
  os meses até/desde o prazo e a fração do período já decorrida.
- **Pontuação de prioridade (0–100)** — o quanto a tarefa passou do
  prazo (ou está perto dele), ponderado pela criticidade do sistema
  (elevador/incêndio/gás = 5 … limpeza = 1, ajustável por tarefa), em
  faixas urgente / alta / média / baixa. Trabalho de segurança vencido
  lidera o plano.
- **Plano de ação ordenado + resumo** — tarefas da mais urgente para a
  menos, percentual em dia, contagens por status e por sistema, próxima
  a vencer, mais vencida, custo estimado das vencidas e códigos de
  recomendação.
- **Catálogo inicial sugerido** — `catalog` lista sistemas e
  periodicidades típicas (elevador mensal, caixa d'água a cada 6 meses,
  extintores anuais, fachada a cada 36 meses, …) como orientação para
  adaptar.
- **Página de checklist trilíngue** — interface completa em inglês
  (padrão), português e espanhol, com seletor EN/PT/ES visível e
  preferência salva em `localStorage`. O herói é o checklist
  interativo: marque as tarefas feitas e veja a barra de progresso,
  filtre por status, as vencidas brilham em vermelho; você também pode
  avaliar uma tarefa sua no formulário.

![Relógio de manutenção por tarefa, gerado pelo agente](assets/grafico.svg)

## Exemplo real (demo determinística)

```console
$ ./bin/ara1081 demo
ARA 1081 Building Guide — demo (fictional building) (2026-12-17)
Building: Residencial Horizonte (fictional) · Tasks: 12 · Systems: 11 · On time: 66.67%
Status: ok 4 · due soon 4 · overdue 4 · overdue estimated cost 8100

Action plan (most urgent first):
   1. T04 [overdue] fire — Test fire alarm and emergency lighting (every 3 mo, last 5 mo ago, due in -2 mo, priority urgent 79)
   2. T06 [overdue] electrical — Thermography of electrical panels (every 12 mo, last 14 mo ago, due in -2 mo, priority urgent 76)
   3. T02 [overdue] water — Clean and disinfect the water tank (every 6 mo, last 7 mo ago, due in -1 mo, priority high 74)
   4. T12 [overdue] garage — Service garage gates and ventilation (every 6 mo, last 9 mo ago, due in -3 mo, priority high 72)
   ...
Next due: T07 · Most overdue: T12
```

Planeje o seu prédio a partir de um JSON (veja `exemplo/predio.json`):

```console
$ ./bin/ara1081 plan exemplo/predio.json
$ ./bin/ara1081 plan exemplo/predio.json --json
$ ./bin/ara1081 catalog
```

A entrada é `{"building":"...","tasks":[...]}` ou um array de tarefas.
Cada tarefa precisa de `id`, `system`, `periodicityMonths` e
`monthsSinceLast`; `task`, `criticality` (1–5) e `estimatedCost` são
opcionais.

## Como rodar

Requer Node.js 22.18+ (type stripping nativo de TypeScript). Sem etapa
de instalação, sem dependências.

```console
./bin/ara1081 demo          # demo offline com prédio fictício
./bin/ara1081 serve         # checklist em http://127.0.0.1:10810/
./bin/ara1081 grafico       # imprime o gráfico SVG determinístico
./bin/ara1081 --version
make test                   # node --test tests/*.test.ts
make check                  # testes + diff do gráfico + demo + exemplo
```

## API local

O servidor escuta **só** em `127.0.0.1:10810`.

| Rota | Descrição |
|---|---|
| `GET /` | Página de checklist trilíngue (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1081","porta":10810}` |
| `GET /api/demo` | Plano completo do prédio fictício da demo |
| `GET /api/catalog` | Sistemas e periodicidades sugeridos |
| `POST /api/plan` | Corpo: `{"building":"...","tasks":[...]}` → tarefas, plano, resumo |

Entrada inválida retorna HTTP 400 com uma mensagem `error` clara.

## Testes

```console
make test
```

19 testes cobrem o núcleo de status/prioridade, a ordenação do plano, o
resumo por sistema, o catálogo, a validação de entrada, o determinismo
da demo e do gráfico, o contrato HTTP e a regra trilíngue (dicionários
EN/PT/ES com conjuntos de chaves idênticos, seletor + preferência salva
+ inglês padrão no HTML servido, e os três READMEs linkando entre si).

## Privacidade

Local e privado por desenho: o servidor escuta só em `127.0.0.1`, sem
CDN, sem telemetria, sem conta e sem requisição externa. O cronograma
do seu prédio nunca sai da máquina; as únicas preferências guardadas
são o idioma da interface e as marcações do checklist no
`localStorage` do navegador.

## Limites honestos

Este guia **não inspeciona nada sozinho**: não tem sensores, nem
registros do prédio, nem conhecimento das normas do lugar onde o prédio
fica — só raciocina sobre o cronograma que você digita, com
periodicidades típicas como orientação inicial. Ele **não** substitui o
síndico, a engenharia habilitada, o manual do prédio, as instruções dos
fabricantes nem normas e vistorias oficiais (bombeiros, certificações
de elevador e gás, e similares). Na dúvida sobre um sistema de
segurança, chame um profissional qualificado. O prédio da demo e suas
datas são fictícios, com data de referência fixa (2026-12-17).

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
