# Changelog

## 1.0.0 — 2026-12-17

- First release: ARA 1081 Building Guide (Guia de Prédios), family
  10xx Mundo Físico & Ambiente.
- Preventive-maintenance planning by system and periodicity: status
  (ok / due soon / overdue), transparent priority score, ordered action
  plan, per-system summary, overdue estimated cost and a suggested
  starting catalogue (`catalog` command / `GET /api/catalog`).
- CLI: `demo`, `plan <building.json>`, `catalog`, `grafico`, `serve`,
  `--version`.
- Local API on 127.0.0.1:10810 (`/api/health`, `/api/demo`,
  `/api/catalog`, `POST /api/plan`) and a trilingual checklist page
  (EN default, PT, ES) with saved language and checklist progress.
- Deterministic demo (fictional building, 12 tasks, 2026-12-17) and chart.
