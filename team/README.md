# PopClip Phone Formatter — Release-Ready Team

Небольшая команда из 4 ролей для одной реальной задачи: держать репозиторий PopClip Phone Formatter в **release-ready** состоянии (README EN/RU, RELEASE_NOTES, версия, zip, тесты, ссылки, отчёт).

## Состав команды

| Роль | Работа | Вход → выход | Кому передаёт |
|---|---|---|---|
| **Lead** | Принимает задачу, маршрутизирует, обновляет `team.md`, говорит с пользователем | запрос + `team.md` → handoff + отчёт | Docs / Verifier / Checker / User |
| **Docs Sync** | Синхронизирует README EN/RU, RELEASE_NOTES, версию/счётчики и отчёт | handoff + факты → diff только документации | Lead → Verifier |
| **Release Verifier** | Запускает реальные проверки и аудит ссылок, пишет `team/runs/*` | handoff + репозиторий → лог команд | Checker |
| **Checker** | Оценивает результат 1–5 по `DONE_MEANS`, возвращает дефекты (≤2 круга) | handoff + лог → score/verdict | Lead (≥4) или Docs/Verifier (<4) |

Промпты: [`team/agents/`](agents/). Память команды: [`../team.md`](../team.md).

## Граф

```text
User ──approve──> [Lead] ──scope──> [Docs Sync] ──diff──> [Release Verifier]
                     ^                                        │
                     │                                   handoff+log
                     └────score>=4─── [Checker] <─────────────┘
                                         │ score<4 (max 2 rounds)
                                         └──exact fix──> [Docs] / [Verifier]
```

Текст на 10 секунд: **User → Lead → Docs → Verifier → Checker → Lead (≥4) → User**.
Независимые проверки внутри Verifier (git/test/typecheck/JSC/harness/zip/version/audit/links) запускаются пачкой, затем join в один лог.

## Handoff

Каждый агент начинает с чтения `team.md` и handoff-заметки:

```md
- Done: ...
- Attached: ...
- Open: ...
- Check first: ...
```

## Инструменты v1

| Инструмент | Зачем | Чего нельзя делать |
|---|---|---|
| `read` / markdown-файлы | читать `team.md`, доки, код | Docs не трогает код/тесты/zip; Checker только читает |
| `make` / `node` / `npm audit` | реальные проверки проекта | Verifier не пушит, не релизит, не удаляет файлы |
| `git` / `gh` (read-only в v1) | commit/status/branch в отчёте | никто не пушит/не создаёт тег/релиз без одобрения |
| `team/scripts/check-readme-links.py` | локальные/внешние ссылки + SVG XML | Verifier не правит README, только фиксирует ошибки |
| `curl` (внутри link-скрипта) | проверка HTTP-доступности URL | не отправлять секреты/PII; таймаут и retry |

Внешние LLM API в v1 не вызываются; секреты не нужны. Роли описаны промптами, а реальный прогон выполняет детерминированный `team/run.py` по тем же гейтам.

## Запуск

Одна команда из корня репозитория:

```bash
./team/run.sh              # обычная проверка
./team/run.sh --release    # release-кандидат: + чистый git + latest library, нужен score 5
```

Результат — новый markdown-лог в `team/runs/YYYY-MM-DD-HHMMSS.md` и 5-строчный отчёт Lead в терминале. Код возврата `0` — Checker ≥4 (в `--release` режиме — только 5/5); `1` — есть дефекты/эскалация. Публикация не выполняется: только approval-точка.

`team/run.sh` также запускается в CI (`.github/workflows/team.yml`) на push/PR; `jsc`/`harness` пропускаются с явной пометкой, если платформа их не поддерживает. Еженедельное расписание пока не включено — требуется отдельное одобрение.

## 5 самых вероятных сбоев и защиты

| Сбой | Защита до первого запуска |
|---|---|
| Устаревшие версии/бейджи/счётчики | `make check-version-sync` + проверка README EN/RU и `RELEASE_NOTES` в `run.py` |
| Таймаут/флап внешних ссылок | `check-readme-links.py`: curl timeout + 3 retry + `--no-external` fallback, retry пишется в лог |
| Конфликт агентов за файлы | Docs — только docs; Verifier читает/запускает; Checker read-only; Lead только координирует |
| Устаревший zip или библиотека | `make verify-zip` и `make check-lib` (в run: verify-zip; отдельно check-lib) |
| Потеря контекста/частичный результат | каждый агент читает `team.md` + handoff; Verifier пишет полный лог; Checker сверяет с логом |

## Петли и одобрение

- Checker ставит 1–5; **≥4** идёт Lead-у (в `--release` — только 5/5). При `<4` возврат Docs или Verifier с точным фиксом, максимум 2 круга, затем эскалация пользователю.
- Никаких push, tag, release, schedule, install без явного подтверждения пользователя.
- После каждого запуска Lead обновляет `team.md`.

## 7-дневный план запуска

- **Day 1:** Lead + Docs проверяют `team.md` и README EN/RU на текущем релизе.
- **Day 2:** Verifier прогоняет `make test/typecheck/jsc`, лог в `team/runs/`.
- **Day 3:** добавить `make verify-zip` + `make check-version-sync` + `make audit` в еженедельный прогон.
- **Day 4:** подключить link-audit (локальные + внешние ссылки + SVG) и фиксировать retries.
- **Day 5:** Checker формализует 5 критериев и порог ≥4; первый PASS.
- **Day 6:** запуск на реальном релизном изменении; при провале — один круг возврата.
- **Day 7:** Lead обновляет `team.md`, выбирает слабейшую роль и предлагает одно изменение на утверждение.
