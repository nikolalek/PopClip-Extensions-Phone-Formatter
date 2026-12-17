<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:0f766e,100:22c55e&height=220&section=header&text=Phone%20Formatter&fontSize=68&fontColor=ffffff&fontAlignY=38&fontStyle=bold&desc=PopClip%20extension%20for%20macOS&descSize=20&descAlignY=58&descColor=ffffffbb&animation=fadeIn&stroke=ffffff&strokeWidth=2" width="100%" alt="Phone Formatter banner"/>
</div>

<div align="center">

[![Version](https://img.shields.io/badge/version-2.8.0-22c55e?style=for-the-badge&logo=git&logoColor=white)](https://github.com/nikolalek/PopClip-Extensions-Phone-Formatter/releases)
[![PopClip](https://img.shields.io/badge/PopClip-4200+-0ea5e9?style=for-the-badge&logo=apple&logoColor=white)](https://pilotmoon.com/popclip/)
[![macOS](https://img.shields.io/badge/macOS-11+-111827?style=for-the-badge&logo=apple&logoColor=white)](https://www.apple.com/macos/)
[![License](https://img.shields.io/badge/license-MIT-f59e0b?style=for-the-badge)](LICENSE)
[![Tests](https://img.shields.io/badge/tests-751%20%C3%973%20%2B%2071-6366f1?style=for-the-badge)](test/phonefmt.test.js)

[🇬🇧 English](README.md) · [🇷🇺 Русский](README.ru.md)

</div>

---

## ✨ About

**Phone Formatter** is a PopClip extension for macOS that formats phone numbers with extensions to **E.164**, **E.123**, **RFC 3966**, and Russian **GOST R 7.0.97-2016** notation.

It keeps the text around a number in place, works offline with a bundled `libphonenumber-js`, supports 42 countries and 16 interface languages, and can strip surrounding junk on request.

## 🎯 Output Formats

| Format | Output | Use Case |
|--------|--------|----------|
| 📱 **Contacts** | `+19175551234,123` | Address books, CRM (E.164) |
| 📄 **Documents** | `+1 917 555 1234 ext. 123` | Emails, documents (E.123) |
| 📋 **GOST** | `+7 (900) 123-45-67, доб. 123` | RU documents (GOST R 7.0.97-2016, RU country only) |
| 🌐 **Web** | `tel:+19175551234;ext=123` | Clickable links (RFC 3966) |

## ✨ Key Capabilities

- ✅ Automatic extension detection (`доб.`, `ext.`, `x`, `#`, `,`, `;`, `Durchwahl`, `poste`, …)
- ✅ Smart parsing of messy input (`++`, `00`-prefix, quotes, `Тел:`, `tel:` URIs)
- ✅ Formats in place: words, punctuation and list separators stay intact
- ✅ Optional **Strip junk around numbers** setting for phone-only lines
- ✅ Full-width digits (`８４９５…`) are normalized before formatting
- ✅ Validated against the bundled `libphonenumber-max.js` (offline-first; 1.13.19)
- ✅ Runtime output guard: strict E.164 / RFC 3966 check before paste
- ✅ Hold **Option (⌥)** on **Documents** to invert format (`intl ↔ natl`)
- ✅ Format toggles in Settings: E.164, E.123, Web; a single enabled format skips the submenu
- ✅ GOST appears only when the country option is RU and the selection contains an RU number
- ✅ Country resolution: explicit `+CC`/`00` wins; local numbers use the selected Default country or a unique supported country (ambiguous local numbers are never guessed)
- ✅ Manual fallback when the bundled library is missing or crashes (a library-valid rejection is final)

> ℹ️ **GOST is RU-only.** If you disable Contacts, Documents, and Web, the menu appears only for Russian numbers. Enable at least one standard format for US/German/other numbers.

## 🖼️ Preview

| Settings Panel | PopClip Menu |
|:--------------:|:------------:|
| <img src="screenshot1.png" width="320" alt="Settings panel"/> | <img src="screenshot.png" width="320" alt="PopClip menu"/> |

## 🚀 Installation

1. Install [PopClip](https://pilotmoon.com/popclip/) (version 4200+).
2. Download `phone-formatter.popclipextz` from [Releases](https://github.com/nikolalek/PopClip-Extensions-Phone-Formatter/releases/latest).
3. Double-click to install.
4. Set your default country in extension settings.

## 🧭 Usage

**Basic**

1. Select any phone number.
2. Hover the 📱 button and pick a format from the submenu.

**Advanced**

- Hold **Option (⌥)** when clicking **Documents** to invert format (`intl ↔ natl`).
- **GOST** appears when the country option is RU and the selection has an RU number; never for other countries.
- Formats are toggled in Settings; with a single format enabled it appears without the submenu.
- **Clean garbage around numbers** (optional): strips quote marks, apostrophes, extra brackets and `+` around phone-only lines; words, annotations and list separators stay intact.
- International numbers with `+CC` or `00` are resolved by their own country code, regardless of the default country setting.

### Supported Input Formats

| Input Type | Example |
|------------|---------|
| International | `+1 (917) 555-1234` |
| IDD prefix | `0019175551234` |
| National | `(917) 555-1234` / `8 (900) 123-45-67` |
| Plain digits | `19175551234` |
| With extension | `+19175551234 ext. 123`, `+79001234567 доб. 123`, `+442079460958#123` |
| URI format | `tel:+19175551234;ext=123` |
| Multiple plus signs | `++19175551234` |

### Output Examples

| Input | Contacts | Documents (intl) | Web |
|-------|----------|------------------|-----|
| `(917) 555-1234` | `+19175551234` | `+1 917 555 1234` | `tel:+19175551234` |
| `8 900 123 45 67` | `+79001234567` | `+7 900 123 45 67` | `tel:+79001234567` |
| `+44 20 7946 0958 x123` | `+442079460958,123` | `+44 20 7946 0958 ext. 123` | `tel:+442079460958;ext=123` |

## 🌍 Supported Countries

<details>
<summary><strong>View all 42 countries</strong></summary>

> Extension length is 1–6 digits for every country — one uniform limit enforced by the formatter.

| Country | Code | National Length | Ext. Length |
|---------|------|-----------------|-------------|
| 🇷🇺 Russia | +7 | 10 | 1-6 |
| 🇺🇸 United States | +1 | 10 | 1-6 |
| 🇬🇧 United Kingdom | +44 | 9-11 | 1-6 |
| 🇩🇪 Germany | +49 | 8-11 | 1-6 |
| 🇫🇷 France | +33 | 9 | 1-6 |
| 🇨🇳 China | +86 | 8, 10-11 | 1-6 |
| 🇯🇵 Japan | +81 | 9-11 | 1-6 |
| 🇰🇷 South Korea | +82 | 8-10 | 1-6 |
| 🇧🇷 Brazil | +55 | 8, 10-11 | 1-6 |
| 🇮🇳 India | +91 | 10 | 1-6 |
| 🇦🇺 Australia | +61 | 9 | 1-6 |
| 🇨🇦 Canada | +1 | 10 | 1-6 |
| 🇲🇽 Mexico | +52 | 10-11 | 1-6 |
| 🇮🇹 Italy | +39 | 9-11 | 1-6 |
| 🇪🇸 Spain | +34 | 9 | 1-6 |
| 🇳🇱 Netherlands | +31 | 8-9 | 1-6 |
| 🇵🇱 Poland | +48 | 8-9 | 1-6 |
| 🇹🇷 Turkey | +90 | 10 | 1-6 |
| 🇹🇭 Thailand | +66 | 8-9 | 1-6 |
| 🇸🇪 Sweden | +46 | 7-9 | 1-6 |
| 🇳🇴 Norway | +47 | 8 | 1-6 |
| 🇩🇰 Denmark | +45 | 8 | 1-6 |
| 🇫🇮 Finland | +358 | 8-9 | 1-6 |
| 🇦🇹 Austria | +43 | 8-13 | 1-6 |
| 🇨🇭 Switzerland | +41 | 9 | 1-6 |
| 🇧🇪 Belgium | +32 | 8-9 | 1-6 |
| 🇮🇪 Ireland | +353 | 8-9 | 1-6 |
| 🇵🇹 Portugal | +351 | 9 | 1-6 |
| 🇬🇷 Greece | +30 | 10 | 1-6 |
| 🇨🇿 Czech Republic | +420 | 9 | 1-6 |
| 🇭🇺 Hungary | +36 | 8-9 | 1-6 |
| 🇷🇴 Romania | +40 | 9 | 1-6 |
| 🇧🇬 Bulgaria | +359 | 8-9 | 1-6 |
| 🇭🇷 Croatia | +385 | 8-9 | 1-6 |
| 🇸🇮 Slovenia | +386 | 8 | 1-6 |
| 🇸🇰 Slovakia | +421 | 9 | 1-6 |
| 🇱🇹 Lithuania | +370 | 8 | 1-6 |
| 🇱🇻 Latvia | +371 | 8 | 1-6 |
| 🇪🇪 Estonia | +372 | 7-8 | 1-6 |
| 🇨🇾 Cyprus | +357 | 8 | 1-6 |
| 🇲🇹 Malta | +356 | 8 | 1-6 |
| 🇱🇺 Luxembourg | +352 | 8-9 | 1-6 |

</details>

## 🗣️ Localization

Interface available in 16 languages:

> English, Русский, Deutsch, Français, 中文, 日本語, Italiano, Español, Nederlands, Polski, Português (BR), 한국어, Tiếng Việt, Türkçe, Slovenčina, Dansk

## 🛠️ Tech Stack

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=111827)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![libphonenumber-js](https://img.shields.io/badge/libphonenumber--js-1.13.19-2563eb?style=for-the-badge)
![GitHub Actions](https://img.shields.io/badge/GitHub%20Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white)

## ⚙️ Technical Details

<details>
<summary><strong>Architecture</strong></summary>

```text
Input → Clean & Parse Extension → libphonenumber-max (bundled, offline)
                                          ↓
                                     isValid()?
                                     ┌────┴────┐
                                    YES        NO → reject
                                     ↓
                               Format E.164
                                     ↓
                    Format by type (contact/document/gost/web)
                                     ↓
                     Spec guard (E.164 / RFC 3966) → Add extension
```

**Validation flow:**

1. Clean input (remove garbage, fix `+++` → `+`, `00` → `+` with library check).
2. Parse with bundled `libphonenumber`: explicit `+CC`/`00` picks the country from the number; local numbers use the selected default country or a unique supported country (RU/KZ `8`/`7` trunk fix included).
3. If parsed but `isValid() = false` → reject (manual fallback runs only when the bundled library is unavailable or throws; a library rejection is final).
4. Format according to output type; strict regex guard for `contact`/`web`.

**Tests:** `make test` runs `test/phonefmt.test.js` — randomized conformance across the 42 offered countries (E.164 vs library, exact E.123/GOST and national format, RFC 3966 shape).

</details>

<details>
<summary><strong>Dependencies</strong></summary>

- **Runtime**: `libphonenumber-max.js` (bundled IIFE, ~280 KB, offline)
- **Library version**: `libphonenumber-js` 1.13.19
- **Updates**: `make check-lib` shows bundled vs latest; `make update-lib` rebuilds the bundle from npm when stale
- **Platform**: PopClip 4200+
- **OS**: macOS 11+

</details>

<details>
<summary><strong>Development</strong></summary>

```bash
make test              # syntax + 751 × 3 seeds + 71 fallback checks
make typecheck         # TypeScript checks for Config.js
make jsc               # run the harness in real JavaScriptCore
make verify-zip        # verify the release archive matches sources
make check-version-sync
make audit             # npm audit (high/critical)
make release           # tag + GitHub Release from VERSION
```

</details>

## 🤝 Contributing

1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/amazing-feature`).
3. Commit changes (`git commit -m 'Add amazing feature'`).
4. Push to the branch (`git push origin feature/amazing-feature`).
5. Open a Pull Request.

## 🐛 Reporting Issues

Found a bug? Please [open an issue](https://github.com/nikolalek/PopClip-Extensions-Phone-Formatter/issues) with:

- Input phone number
- Expected output
- Actual output
- PopClip version

## 📝 Changelog

### v2.8.0

**New:**
- Optional **Strip junk around numbers** checkbox in Settings: on phone-only lines it removes quote marks, apostrophes, stray brackets and extra `+`; words, annotations and list separators stay intact
- Country resolution: numbers with explicit `+CC`/`00` use their own country and extension label; local numbers use the selected Default country, then a unique supported country is auto-detected (ambiguous local numbers are never guessed)

**Tooling:**
- Bundled libphonenumber-js updated 1.13.18 → 1.13.19
- Tests: 751 checks × 3 seeds + 71 fallback

---

## 📄 License

[MIT](LICENSE) © nikolalek

<div align="center">

<sub>README styled with <a href="https://lebedevnet.github.io/ReadmeForge/">ReadmeForge</a></sub>

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0f766e,100:22c55e&height=120&section=footer" width="100%" alt="Footer wave"/>

</div>
