## What's New

### v2.7.1

**Fixes:**
- Fallback path (library unavailable or throwing) now matches the library on brackets and extensions: `(84951234567)`, `(+7 …)`, nested parentheses, `[84951234567] (123)` and `[84951234567] ext. 12` no longer leave stray brackets or skip the extension
- Removed the 30-character extension scan window in the library path; a bare `(123)` after long spaces is recognised
- Non-string input and numbers longer than 15 digits are rejected consistently for all formats
- US manual document format uses spaces: `+1 202 555 0134`

**Tooling:**
- Bundled libphonenumber-js updated 1.13.16 → 1.13.18
- `npm audit` gate added to CI and `make release`
- Tests: 709 checks × 3 seeds + 71 fallback; lib/no-lib parity corpus, idempotency and option-sync checks

---

## Что нового

### v2.7.1

**Исправления:**
- Ручной fallback (библиотека недоступна или бросает исключение) теперь совпадает с библиотекой по скобкам и добавочным: `(84951234567)`, `(+7 …)`, вложенные скобки, `[84951234567] (123)` и `[84951234567] ext. 12` больше не оставляют лишних скобок и не теряют добавочный
- Убрано 30-символьное окно поиска добавочного в библиотечном пути; голый `(123)` после длинных пробелов распознаётся
- Нестроковый ввод и номера длиннее 15 цифр отклоняются одинаково для всех форматов
- Документный формат США в ручном пути использует пробелы: `+1 202 555 0134`

**Инструменты:**
- Бандл libphonenumber-js обновлён 1.13.16 → 1.13.18
- Гейт `npm audit` добавлен в CI и `make release`
- Тесты: 709 проверок × 3 сида + 71 проверок fallback; корпус паритета lib/no-lib, идемпотентность и синхронизация опций

---

## Installation / Установка

1. Download / Скачайте `phone-formatter.popclipextz`
2. Double-click to install / Дважды кликните для установки
3. Set your default country in extension settings / Настройте страну по умолчанию в параметрах расширения

## Support / Поддержка

- [Report an issue / Сообщить об ошибке](https://github.com/nikolalek/PopClip-Extensions-Phone-Formatter/issues)
- [Documentation / Документация](https://github.com/nikolalek/PopClip-Extensions-Phone-Formatter#readme)
