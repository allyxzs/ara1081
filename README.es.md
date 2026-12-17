# ARA 1081 · Guía de Edificios

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![Demo de ARA 1081 Guía de Edificios](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo de ARA 1081" width="96" align="left">

**Una lista de mantenimiento preventivo para tu edificio — por sistema
y periodicidad, con lo vencido imposible de ignorar, calculado
localmente a partir del cronograma que tú proporcionas.**

ARA 1081 (Guia de Prédios) sigue las tareas de mantenimiento de los
sistemas del edificio: ascensor, depósito de agua, extintores y alarma
de incendios, fachada, cuadros eléctricos, pararrayos, gas, tejado,
fontanería, piscina, garaje. Da a cada tarea una periodicidad en meses
y hace cuántos meses se hizo por última vez, y devuelve el estado (al
día / vence pronto / vencida), una puntuación de prioridad transparente
que pesa primero los sistemas de seguridad de vida, y un plan de acción
ordenado. Todo funciona en tu máquina: sin cuenta, sin telemetría, sin
red externa, cero dependencias (solo la biblioteca estándar de
Node 22+).

<br clear="left">

![Página de la lista con las vencidas destacadas](assets/print.png)

## Qué hace

- **Estado por tarea** — vencida cuando el período ya pasó, vence
  pronto cuando el plazo está a un mes o menos, al día en los demás
  casos; con los meses hasta/desde el plazo y la fracción del período
  ya transcurrida.
- **Puntuación de prioridad (0–100)** — cuánto pasó la tarea del plazo
  (o cuán cerca está), ponderado por la criticidad del sistema
  (ascensor/incendios/gas = 5 … limpieza = 1, ajustable por tarea), en
  bandas urgente / alta / media / baja. El trabajo de seguridad vencido
  lidera el plan.
- **Plan de acción ordenado + resumen** — tareas de la más urgente a la
  menos, porcentaje al día, conteos por estado y por sistema, próxima
  en vencer, más vencida, coste estimado de las vencidas y códigos de
  recomendación.
- **Catálogo inicial sugerido** — `catalog` lista sistemas y
  periodicidades típicas (ascensor mensual, depósito de agua cada 6
  meses, extintores anuales, fachada cada 36 meses, …) como orientación
  para adaptar.
- **Página de lista trilingüe** — interfaz completa en inglés (por
  defecto), portugués y español, con selector EN/PT/ES visible y
  preferencia guardada en `localStorage`. El héroe es la lista
  interactiva: marca las tareas hechas y mira la barra de progreso,
  filtra por estado, las vencidas brillan en rojo; también puedes
  evaluar una tarea tuya en el formulario.

![Reloj de mantenimiento por tarea, generado por el agente](assets/grafico.svg)

## Ejemplo real (demo determinística)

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

Planifica tu edificio desde un JSON (ver `exemplo/predio.json`):

```console
$ ./bin/ara1081 plan exemplo/predio.json
$ ./bin/ara1081 plan exemplo/predio.json --json
$ ./bin/ara1081 catalog
```

La entrada es `{"building":"...","tasks":[...]}` o un array de tareas.
Cada tarea necesita `id`, `system`, `periodicityMonths` y
`monthsSinceLast`; `task`, `criticality` (1–5) y `estimatedCost` son
opcionales.

## Cómo ejecutar

Requiere Node.js 22.18+ (type stripping nativo de TypeScript). Sin paso
de instalación, sin dependencias.

```console
./bin/ara1081 demo          # demo sin conexión con edificio ficticio
./bin/ara1081 serve         # lista en http://127.0.0.1:10810/
./bin/ara1081 grafico       # imprime el gráfico SVG determinístico
./bin/ara1081 --version
make test                   # node --test tests/*.test.ts
make check                  # pruebas + diff del gráfico + demo + ejemplo
```

## API local

El servidor escucha **solo** en `127.0.0.1:10810`.

| Ruta | Descripción |
|---|---|
| `GET /` | Página de lista trilingüe (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1081","porta":10810}` |
| `GET /api/demo` | Plan completo del edificio ficticio de la demo |
| `GET /api/catalog` | Sistemas y periodicidades sugeridos |
| `POST /api/plan` | Cuerpo: `{"building":"...","tasks":[...]}` → tareas, plan, resumen |

La entrada inválida devuelve HTTP 400 con un mensaje `error` claro.

## Pruebas

```console
make test
```

19 pruebas cubren el núcleo de estado/prioridad, el orden del plan, el
resumen por sistema, el catálogo, la validación de entrada, el
determinismo de la demo y del gráfico, el contrato HTTP y la regla
trilingüe (diccionarios EN/PT/ES con conjuntos de claves idénticos,
selector + preferencia guardada + inglés por defecto en el HTML
servido, y los tres README enlazándose entre sí).

## Privacidad

Local y privado por diseño: el servidor escucha solo en `127.0.0.1`,
sin CDN, sin telemetría, sin cuenta y sin peticiones externas. El
cronograma de tu edificio nunca sale de la máquina; las únicas
preferencias guardadas son el idioma de la interfaz y las marcas de la
lista en el `localStorage` del navegador.

## Límites honestos

Esta guía **no inspecciona nada por sí sola**: no tiene sensores, ni
registros del edificio, ni conocimiento de las normas del lugar donde
está el edificio; solo razona sobre el cronograma que escribes, con
periodicidades típicas como orientación inicial. **No** reemplaza al
administrador del edificio, la ingeniería habilitada, el manual del
edificio, las instrucciones de los fabricantes ni las normas e
inspecciones oficiales (bomberos, certificaciones de ascensor y gas, y
similares). Ante la duda sobre un sistema de seguridad, llama a un
profesional cualificado. El edificio de la demo y sus fechas son
ficticios, con fecha de referencia fija (2026-12-17).

## Licencia

MIT © 2026 allyxzs — ver [LICENSE](LICENSE).
