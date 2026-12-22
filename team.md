# Team memory — PopClip Phone Formatter

## Goal
Держать репозиторий PopClip Phone Formatter в release-ready состоянии: README EN/RU, RELEASE_NOTES, версия/счётчики, zip, тесты, ссылки и отчёт.

## Agents
- **Lead** — маршрутизация, handoff, `team.md`, отчёт пользователю; только Lead говорит с пользователем.
- **Docs Sync** — документация (README EN/RU, RELEASE_NOTES, AUDIT_REPORT); не трогает код/тесты/zip.
- **Release Verifier** — реальные проверки и лог `team/runs/*`; ничего не правит.
- **Checker** — оценка 1–5 по `DONE_MEANS`, возврат дефектов (≤2 круга), порог ≥4.

Промпты: `team/agents/*.md`. Граф и запуск: `team/README.md`.

## Decisions
- v1 без внешних LLM API: роли — промпты, реальный прогон выполняет `team/run.py` по тем же гейтам; секреты не требуются.
- Только чтение/проверки в v1; push, tag, release, install, schedule — только после явного одобрения пользователя.
- Один лог на запуск в `team/runs/`; отчёт пользователю — 5 строк.
- Проверка ссылок вынесена в `team/scripts/check-readme-links.py` (локальные пути, SVG XML, HTTP 200 с retry).
- v2: добавлены `--release`-режим (чистый git + latest library, требуется 5/5) и CI `.github/workflows/team.yml`; еженедельное расписание не включено без отдельного подтверждения.

## Tools
- files/read: читать `team.md`, docs, код; Docs пишет только docs, Checker/Verifier read-only.
- make/node/npm audit: запускать проверки; never push/release/delete.
- git/gh read-only: фиксировать branch/commit; never push/tag/release without approval.
- link-audit script: проверять ссылки/SVG; never edit docs.

## Lessons
- 2026-12-22: первый прогон `./team/run.sh` прошёл все проверки (exit 0) и дал Checker 5/5, но в логе `Check first` остался литерал `{stamp}` из-за строки без f-префикса. Исправлено в `team/run.py`; повторный прогон дал чистый лог.
- `make harness` зависит от установленного `/Applications/PopClip.app`; при отсутствии приложения `run.py` явно пишет SKIPPED и не скрывает это.
- Внешние ссылки иногда требуют retry (link-audit), это фиксируется в логе; при отсутствии сети предусмотрен `--no-external`.

## Runs
- `team/runs/2026-12-22-140902.md` — v1 PASS, Checker 5/5; тесты 751×3 + 71, typecheck, JSC, harness, verify-zip, version-sync, audit, links 30/30 (local 16/16, SVG 3).
- `team/runs/2026-12-22-140836.md` — первый прогон, тот же результат; в логе был косметический литерал `{stamp}` (исправлен во втором запуске).
- `team/runs/2026-12-22-141017.md` — v2 standard PASS, 5/5 (после добавления `--release` и CI workflow).
- `team/runs/2026-12-22-141042.md` — v2 `--release` PASS, 5/5: чистый git, latest library 1.13.19, всех проверок хватает; публикация только после approval.
