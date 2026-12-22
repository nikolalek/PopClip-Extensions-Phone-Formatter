// # popclip
// name:
//   ru: Телефонный Форматер
//   en: Phone Formatter
//   de: Telefon-Formatierer
//   fr: Formateur de Téléphone
//   zh-Hans: 电话格式化器
//   ja: 電話フォーマッター
//   it: Formattatore Telefono
//   es: Formateador de Teléfono
//   nl: Telefoon Formatter
//   pl: Formatter Telefonu
//   pt-BR: Formatador de Telefone
//   ko: 전화번호 포맷터
//   vi: Định dạng Số điện thoại
//   tr: Telefon Biçimleyici
//   sk: Formátovač Telefónu
//   da: Telefon Formatter
// author: nikolalek
// identifier: ru.nikolalek.extension.phone-formatter
// description:
//   ru: Форматирование телефонных номеров с добавочными в стандарты E.164, E.123, RFC 3966
//   en: Format phone numbers with extensions to E.164, E.123, RFC 3966 standards
//   de: Formatierung von Telefonnummern mit Nebenstellen nach E.164, E.123, RFC 3966
//   fr: Formatage des numéros de téléphone avec extensions selon E.164, E.123, RFC 3966
//   zh-Hans: 按照 E.164、E.123、RFC 3966 标准格式化带分机号的电话号码
//   ja: E.164、E.123、RFC 3966 標準に従った内線番号付き電話番号のフォーマット
//   it: Formattazione numeri telefono con interni secondo standard E.164, E.123, RFC 3966
//   es: Formateo de números telefónicos con extensiones según estándares E.164, E.123, RFC 3966
//   nl: Formattering van telefoonnummers met extensies volgens E.164, E.123, RFC 3966
//   pl: Formatowanie numerów telefonów z wewnętrznymi według standardów E.164, E.123, RFC 3966
//   pt-BR: Formatação de números telefônicos com ramais conforme padrões E.164, E.123, RFC 3966
//   ko: E.164, E.123, RFC 3966 표준에 따른 내선 번호가 포함된 전화번호 형식 지정
//   vi: Định dạng số điện thoại có số máy lẻ theo tiêu chuẩn E.164, E.123, RFC 3966
//   tr: E.164, E.123, RFC 3966 standartlarına göre dahili numaralı telefon formatı
//   sk: Formátovanie telefónnych čísiel s prídavnými podľa štandardov E.164, E.123, RFC 3966
//   da: Formatering af telefonnumre med lokalnumre iht. E.164, E.123, RFC 3966 standarder
// icon: iconify:tabler:phone-check
// popclipVersion: 5992
// macosVersion: "11.0"
// requirements: [text]
// entitlements: [dynamic]
// after: paste-result
// keywords: phone number format E.164 E.123 RFC 3966 telephone extension contact document
// options:
//   - identifier: country
//     type: multiple
//     label:
//       ru: Страна по умолчанию (локальные номера)
//       en: Default country (local numbers)
//       de: Standardland (lokale Nummern)
//       fr: Pays par défaut (numéros locaux)
//       zh-Hans: 默认国家（本地号码）
//       ja: デフォルト国（国内番号）
//       it: Paese predefinito (numeri locali)
//       es: País por defecto (números locales)
//       nl: Standaard land (lokale nummers)
//       pl: Domyślny kraj (numery lokalne)
//       pt-BR: País padrão (números locais)
//       ko: 기본 국가(로컬 번호)
//       vi: Quốc gia mặc định (số nội địa)
//       tr: Varsayılan ülke (yerel numaralar)
//       sk: Predvolená krajina (miestne čísla)
//       da: Standardland (lokale numre)
//     values: [RU, US, DE, GB, FR, CN, JP, IT, ES, NL, SE, NO, AU, CA, BR, MX, KR, IN, TH, PL, TR, SK, DK, AT, CH, BE, IE, PT, GR, FI, CZ, HU, RO, BG, HR, SI, LT, LV, EE, CY, MT, LU]
//     valueLabels: ["🇷🇺 Россия", "🇺🇸 United States", "🇩🇪 Deutschland", "🇬🇧 United Kingdom", "🇫🇷 France", "🇨🇳 中国", "🇯🇵 日本", "🇮🇹 Italia", "🇪🇸 España", "🇳🇱 Nederland", "🇸🇪 Sverige", "🇳🇴 Norge", "🇦🇺 Australia", "🇨🇦 Canada", "🇧🇷 Brasil", "🇲🇽 México", "🇰🇷 대한민국", "🇮🇳 भारत", "🇹🇭 ประเทศไทย", "🇵🇱 Polska", "🇹🇷 Türkiye", "🇸🇰 Slovensko", "🇩🇰 Danmark", "🇦🇹 Österreich", "🇨🇭 Schweiz", "🇧🇪 België", "🇮🇪 Éire", "🇵🇹 Portugal", "🇬🇷 Ελλάδα", "🇫🇮 Suomi", "🇨🇿 Česko", "🇭🇺 Magyarország", "🇷🇴 România", "🇧🇬 България", "🇭🇷 Hrvatska", "🇸🇮 Slovenija", "🇱🇹 Lietuva", "🇱🇻 Latvija", "🇪🇪 Eesti", "🇨🇾 Κύπρος", "🇲🇹 Malta", "🇱🇺 Lëtzebuerg"]
//     defaultValue: RU
//   - identifier: docFormat
//     type: multiple
//     label:
//       ru: Формат документов
//       en: Document Format
//       de: Dokumentformat
//       fr: Format document
//       zh-Hans: 文档格式
//       ja: ドキュメント形式
//       it: Formato documento
//       es: Formato documento
//       nl: Documentformaat
//       pl: Format dokumentu
//       pt-BR: Formato documento
//       ko: 문서 형식
//       vi: Định dạng
//       tr: Belge biçimi
//       sk: Formát dokumentu
//       da: Dokumentformat
//     values: [intl, natl]
//     valueLabels: ["🌐 +7 123 456 78 90", "🏠 8 (123) 456-78-90"]
//     defaultValue: intl
//   - identifier: showContact
//     type: boolean
//     label:
//       ru: E.164 (контакт)
//       en: E.164 (contact)
//       de: E.164 (Kontakt)
//       fr: E.164 (contact)
//       zh-Hans: E.164（联系人）
//       ja: E.164（連絡先）
//       it: E.164 (contatto)
//       es: E.164 (contacto)
//       nl: E.164 (contact)
//       pl: E.164 (kontakt)
//       pt-BR: E.164 (contato)
//       ko: E.164 (연락처)
//       vi: E.164 (liên hệ)
//       tr: E.164 (kişi)
//       sk: E.164 (kontakt)
//       da: E.164 (kontakt)
//     defaultValue: true
//   - identifier: showDocument
//     type: boolean
//     label:
//       ru: E.123 (документ)
//       en: E.123 (document)
//       de: E.123 (Dokument)
//       fr: E.123 (document)
//       zh-Hans: E.123（文档）
//       ja: E.123（文書）
//       it: E.123 (documento)
//       es: E.123 (documento)
//       nl: E.123 (document)
//       pl: E.123 (dokument)
//       pt-BR: E.123 (documento)
//       ko: E.123 (문서)
//       vi: E.123 (tài liệu)
//       tr: E.123 (belge)
//       sk: E.123 (dokument)
//       da: E.123 (dokument)
//     defaultValue: true
//   - identifier: showWeb
//     type: boolean
//     label:
//       ru: RFC 3966 (веб)
//       en: RFC 3966 (web)
//       de: RFC 3966 (Web)
//       fr: RFC 3966 (web)
//       zh-Hans: RFC 3966（网页）
//       ja: RFC 3966（ウェブ）
//       it: RFC 3966 (web)
//       es: RFC 3966 (web)
//       nl: RFC 3966 (web)
//       pl: RFC 3966 (sieć)
//       pt-BR: RFC 3966 (web)
//       ko: RFC 3966 (웹)
//       vi: RFC 3966 (web)
//       tr: RFC 3966 (web)
//       sk: RFC 3966 (web)
//       da: RFC 3966 (web)
//     defaultValue: true
//   - identifier: cleanGarbage
//     type: boolean
//     label:
//       ru: Очищать мусор вокруг номера
//       en: Strip junk around numbers
//       de: Überflüssige Zeichen entfernen
//       fr: Supprimer les caractères parasites
//       zh-Hans: 清除号码周围的多余字符
//       ja: 番号以外の余分な文字を削除
//       it: Rimuovi caratteri estranei
//       es: Eliminar caracteres sobrantes
//       nl: Overbodige tekens verwijderen
//       pl: Usuń zbędne znaki
//       pt-BR: Remover caracteres extras
//       ko: 번호 주변 불필요한 문자 제거
//       vi: Xóa ký tự thừa quanh số
//       tr: Gereksiz karakterleri temizle
//       sk: Odstrániť nadbytočné znaky
//       da: Fjern overflødige tegn
//     defaultValue: false

"use strict";

// Architecture: libphonenumber-max (bundled IIFE, offline-first) is the
// authority for parse/validate/format. A library-valid rejection is final;
// #manualNormalize runs only when the bundle is absent or throws. format() null-states:
// short input → unparseable main → non-E.164 → spec-guard fail.
// Outputs: contact = E.164, document = E.123, gost = +7 (XXX) XXX-XX-XX,
// web = RFC 3966 tel: URI. Tests: node test/phonefmt.test.js [SEED=..].

const libPhone = (() => {
    try {
        // Bundle footer also assigns module.exports, so require returns it directly.
        // @ts-ignore the bundle is a plain IIFE, not a module
        const lib = /** @type {any} */ (require("./libphonenumber-max.js"));
        return lib?.parsePhoneNumber ? lib :
            lib?.libphonenumber?.parsePhoneNumber ? lib.libphonenumber :
                lib?.default?.parsePhoneNumber ? lib.default :
                    lib?.default?.libphonenumber?.parsePhoneNumber ? lib.default.libphonenumber :
                        null;
    } catch { return null; }
})();

const COUNTRY = {
    RU: { nationalLength: 10, code: '+7', nationalPrefix: '8', fixedLength: true },
    US: { nationalLength: 10, code: '+1', nationalPrefix: '1', fixedLength: true },
    CA: { nationalLength: 10, code: '+1', nationalPrefix: '1', fixedLength: true },
    DE: { nationalLength: [8, 9, 10, 11], code: '+49', nationalPrefix: '0' },
    GB: { nationalLength: [9, 10, 11], code: '+44', nationalPrefix: '0' },
    FR: { nationalLength: 9, code: '+33', nationalPrefix: '0' },
    CN: { nationalLength: [8, 10, 11], code: '+86', nationalPrefix: '0' },
    JP: { nationalLength: [9, 10, 11], code: '+81', nationalPrefix: '0' },
    IT: { nationalLength: [9, 10, 11], code: '+39' },
    ES: { nationalLength: 9, code: '+34', nationalPrefix: '0' },
    NL: { nationalLength: [8, 9], code: '+31', nationalPrefix: '0' },
    SE: { nationalLength: [7, 8, 9], code: '+46', nationalPrefix: '0' },
    NO: { nationalLength: 8, code: '+47' },
    DK: { nationalLength: 8, code: '+45' },
    AT: { nationalLength: [8, 9, 10, 11, 12, 13], code: '+43', nationalPrefix: '0' },
    CH: { nationalLength: 9, code: '+41', nationalPrefix: '0' },
    BE: { nationalLength: [8, 9], code: '+32', nationalPrefix: '0' },
    IE: { nationalLength: [8, 9], code: '+353', nationalPrefix: '0' },
    PT: { nationalLength: 9, code: '+351', nationalPrefix: '0' },
    GR: { nationalLength: 10, code: '+30' },
    FI: { nationalLength: [8, 9], code: '+358', nationalPrefix: '0' },
    CZ: { nationalLength: 9, code: '+420' },
    HU: { nationalLength: [8, 9], code: '+36', nationalPrefix: '06' },
    PL: { nationalLength: [8, 9], code: '+48' },
    RO: { nationalLength: 9, code: '+40', nationalPrefix: '0' },
    BG: { nationalLength: [8, 9], code: '+359', nationalPrefix: '0' },
    HR: { nationalLength: [8, 9], code: '+385', nationalPrefix: '0' },
    SI: { nationalLength: 8, code: '+386', nationalPrefix: '0' },
    SK: { nationalLength: 9, code: '+421', nationalPrefix: '0' },
    LT: { nationalLength: 8, code: '+370', nationalPrefix: '8' },
    LV: { nationalLength: 8, code: '+371' },
    EE: { nationalLength: [7, 8], code: '+372' },
    CY: { nationalLength: 8, code: '+357' },
    MT: { nationalLength: 8, code: '+356' },
    LU: { nationalLength: [8, 9], code: '+352' },
    TR: { nationalLength: 10, code: '+90', nationalPrefix: '0' },
    AU: { nationalLength: 9, code: '+61', nationalPrefix: '0' },
    BR: { nationalLength: [8, 10, 11], code: '+55', nationalPrefix: '0' },
    MX: { nationalLength: [10, 11], code: '+52', nationalPrefix: '01' },
    KR: { nationalLength: [8, 9, 10], code: '+82', nationalPrefix: '0' },
    IN: { nationalLength: 10, code: '+91', nationalPrefix: '0' },
    TH: { nationalLength: [8, 9], code: '+66', nationalPrefix: '0' },
};

const VALID_CODES = new Set([
    '+1', '+7', '+20', '+27', '+30', '+31', '+32', '+33', '+34', '+36', '+39', '+40', '+41', '+43',
    '+44', '+45', '+46', '+47', '+48', '+49', '+51', '+52', '+53', '+54', '+55', '+56', '+57', '+58',
    '+60', '+61', '+62', '+63', '+64', '+65', '+66', '+81', '+82', '+84', '+86', '+90', '+91', '+92',
    '+93', '+94', '+95', '+98', '+211', '+212', '+213', '+216', '+218', '+220', '+221', '+222', '+223', '+224',
    '+225', '+226', '+227', '+228', '+229', '+230', '+231', '+232', '+233', '+234', '+235', '+236',
    '+237', '+238', '+239', '+240', '+241', '+242', '+243', '+244', '+245', '+246', '+247', '+248', '+249',
    '+250', '+251', '+252', '+253', '+254', '+255', '+256', '+257', '+258', '+260', '+261', '+262',
    '+263', '+264', '+265', '+266', '+267', '+268', '+269', '+290', '+291', '+297', '+298', '+299',
    '+350', '+351', '+352', '+353', '+354', '+355', '+356', '+357', '+358', '+359', '+370', '+371',
    '+372', '+373', '+374', '+375', '+376', '+377', '+378', '+380', '+381', '+382', '+383',
    '+385', '+386', '+387', '+389', '+420', '+421', '+423', '+500', '+501', '+502', '+503', '+504',
    '+505', '+506', '+507', '+508', '+509', '+590', '+591', '+592', '+593', '+594', '+595', '+596',
    '+597', '+598', '+599', '+670', '+672', '+673', '+674', '+675', '+676', '+677', '+678', '+679',
    '+680', '+681', '+682', '+683', '+685', '+686', '+687', '+688', '+689', '+690', '+691',
    '+692', '+850', '+852', '+853', '+855', '+856', '+880', '+886', '+960', '+961', '+962', '+963',
    '+964', '+965', '+966', '+967', '+968', '+970', '+971', '+972', '+973', '+974', '+975', '+976',
    '+977', '+992', '+993', '+994', '+995', '+996', '+998'
]);

const EXT_LABEL = {
    RU: 'доб.', US: 'ext.', CA: 'ext.', GB: 'ext.',
    DE: 'Durchwahl', FR: 'poste', CN: '分机', JP: '内線',
    IT: 'int.', ES: 'ext.', NL: 'tst.', SE: 'anknr',
    NO: 'lnr', DK: 'lok.', AT: 'DW', CH: 'App.',
    BE: 'ext.', IE: 'ext.', PT: 'ext.', GR: 'εσωτ.',
    FI: 'alanumero', CZ: 'linka', HU: 'mellék', PL: 'wew.',
    RO: 'int.', BG: 'вт.', HR: 'lok.', SI: 'int.',
    SK: 'linka', LT: 'vidinis', LV: 'iekš.', EE: 'lisa',
    CY: 'εσωτ.', MT: 'est.', LU: 'poste', TR: 'dahili',
    AU: 'ext.', BR: 'ramal', MX: 'ext.', KR: '내선',
    IN: 'ext.', TH: 'ต่อ'
};

// Single source of truth for extension keywords (longer words first where one
// is a prefix of another). Used by EXT_PATTERNS, PHONE_PATTERN, and findAll.
const EXT_KEYWORDS = String.raw`extension|extn|durchwahl|добавочный|alanumero|vidinis|interno|anknr|poste|内線|내선|分机|ต่อ|mellék|linka|wew\.?|вт\.?|iekš\.?|lisa|ramal|ext\.?|int\.?|tst\.?|lok\.?|dahili|εσωτ\.?|DW|App\.?|lnr|доб\.?|uitb\.?|est\.?`;

// One closing-bracket rule for every extension grammar: parse, scan, and menu.
// They used to diverge (")" only), which hid the menu for "[123 ext. 4]".
const EXT_CLOSE = String.raw`[)\]}]*`;
const OPEN_BRACKETS = { '[': ']', '(': ')', '{': '}' };

const EXT_PATTERNS = [
    /^tel:([+\d\-\(\)\s]+);ext(?:ension)?=(\d+)$/i,
    new RegExp(String.raw`^(.+?)\s*[,;]\s*ext(?:ension)?\s*=\s*(\d+)${EXT_CLOSE}$`, 'i'),
    new RegExp(String.raw`(.+?)[,;]\s*(\d+)${EXT_CLOSE}$`),
    new RegExp(String.raw`(.+?)\s+\(?\s*(?:${EXT_KEYWORDS})\s*[:=]?\s*(\d+)${EXT_CLOSE}$`, 'i'),
    new RegExp(String.raw`(.+?)\s*[x#*]\s*(\d+)${EXT_CLOSE}$`, 'i'),
    // Bare parenthesized extension: "8 495 123-45-67 (123)".
    new RegExp(String.raw`^(.+?)\s+\(\s*(\d{1,6})\s*\)${EXT_CLOSE}$`)
];

// Extension right after a scan span (possibly after its closing bracket).
// The digit lookahead keeps the next number of a list from becoming an ext.
const EXT_AFTER = new RegExp(String.raw`^(?:(?:;ext(?:ension)?=|["']?\s*(?:[,;]\s*[:=]?\s*|\s+)\(?\s*(?:${EXT_KEYWORDS}|[x#*])\s*[:=]?\s*|["']?\s*[,;]\s*[:=]?\s*|["']?[x#*]\s*)(\d{1,6})|\s*\(\s*(\d{1,6})\s*\))(?![\d.\/])`, 'i');

// Date-, IP-, decimal-, and thousands-like strings are not phones.
// IPv4 octets are bounded to 0-255 so dotted phones like 8495.123.45.67 still format.
const OCTET = String.raw`(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)`;
const PHONE_PATTERN = String.raw`(?:tel:)?(?:(?:\+?\d|\(\+?\d)[\d\s\-\(\)\.\/]{5,}\d)(?:\s*(?:(?:;ext(?:ension)?=|(?:\s*[,;]\s*|\s+)\(?\s*(?:${EXT_KEYWORDS}|#|x)\s*[:=]?\s*|\s*[,;]\s*[:=]?\s*|["']?[x#*]\s*)\d{1,6}${EXT_CLOSE}))?(?![\d.\/])`;
const PHONE_REGEX = new RegExp(PHONE_PATTERN, 'i');
const NON_PHONE_TEXT = new RegExp(String.raw`^(?:tel:)?\s*(?:(?:${OCTET}\.){3}${OCTET}|(?:\d{1,4}\.){5,}\d{1,4}|\d{1,4}[-.\/]\d{1,2}[-.\/]\d{1,4}|\d{1,3}(?:[.\/]\d{3})+|\+?\d{1,6}[.\/]\d{1,6})$`, 'i');
const isNonPhoneText = (value) => NON_PHONE_TEXT.test(String(value).replace(/\s+/g, ''));
const digitCount = (value) => (String(value).match(/\d/g) || []).length;

const MIN_PHONE_DIGITS = 7;
const MAX_INPUT_LENGTH = 4096;
const DEFAULT_COUNTRY = 'RU';

// Compatibility forms (full-width digits like ８４９５) become ASCII before matching.
const normalizeText = (value) => String(value ?? '').normalize('NFKC');

// Shared span post-processing: optional extension after the number, then a
// wrapping bracket pair. Both lib and fallback scans must agree on this.
function extendSpan(text, startsAt, endsAt, ext) {
    let s = startsAt, e = endsAt;
    if (!ext) {
        const closeRun = text.substring(e).match(/^[)\]}]+/);
        const close = closeRun ? closeRun[0].length : 0;
        const extMatch = text.substring(e + close).match(EXT_AFTER);
        if (extMatch) {
            let length = extMatch[0].length;
            const opened = (extMatch[0].match(/[(\[{]/g) || []).length;
            const closed = (extMatch[0].match(/[\])}]/g) || []).length;
            if (opened > closed) {
                const tail = text.substring(e + close + length).match(/^[\])}]/);
                if (tail) length += tail[0].length;
            }
            e += close + length;
            ext = extMatch[1] || extMatch[2];
        }
    }
    const pairAt = (at) => {
        const closer = at >= 0 ? OPEN_BRACKETS[text[at]] : undefined;
        if (!closer) return -1;
        if (text[e] === closer) { e++; return at; }
        if (text.slice(at + 1, e).includes(closer)) return at;
        return -1;
    };
    const opened = [s - 1, s].map(pairAt).find(at => at >= 0);
    if (opened !== undefined) s = opened;
    else if (OPEN_BRACKETS[text[s]]) s++;
    return { startsAt: s, endsAt: e, ext };
}

// Unknown country values must behave the same in the menu and the formatter.
function normalizeCountry(value) {
    const country = String(value || DEFAULT_COUNTRY).trim().toUpperCase();
    return COUNTRY[country] ? country : DEFAULT_COUNTRY;
}

const RUSSIAN_AREA_CODES = new Set([
    '495', '499', '496', '498', '812', '813', '900', '901', '902', '903', '904', '905', '906', '907', '908', '909', '910', '911', '912', '913', '914', '915', '916', '917', '918', '919', '920', '921', '922', '923', '924', '925', '926', '927', '928', '929', '930', '931', '932', '933', '934', '936', '937', '938', '939', '950', '951', '952', '953', '954', '955', '956', '957', '958', '959', '960', '961', '962', '963', '964', '965', '966', '967', '968', '969', '970', '971', '977', '978', '980', '981', '982', '983', '984', '985', '986', '987', '988', '989', '990', '991', '992', '993', '994', '995', '996', '997', '998', '999', '301', '302', '303', '304', '305', '306', '307', '308', '309', '331', '332', '333', '334', '335', '336', '337', '338', '339', '341', '342', '343', '344', '345', '346', '347', '348', '349', '351', '352', '353', '354', '365', '367', '368', '369', '381', '382', '383', '384', '385', '387', '388', '390', '391', '394', '395', '401', '411', '412', '413', '414', '415', '416', '417', '421', '423', '424', '426', '427', '471', '472', '473', '474', '475', '481', '482', '483', '484', '485', '486', '487', '491', '492', '493', '494', '496', '497', '498', '811', '814', '815', '816', '817', '818', '821', '822', '831', '833', '834', '835', '836', '841', '842', '844', '845', '846', '848', '851', '852', '854', '855', '861', '862', '863', '865', '866', '867', '869', '871', '872', '873', '877', '878', '879', '881', '882', '883', '884', '885', '886', '887', '891', '892', '893', '894', '896'
]);

class PhoneFormatter {
    #country;
    #cfg;
    #extLabel;
    #docFormat;
    #cleanGarbage;

    constructor(country, docFormat, cleanGarbage = false) {
        this.#country = normalizeCountry(country);
        this.#cfg = COUNTRY[this.#country];
        this.#extLabel = EXT_LABEL[this.#country];
        this.#docFormat = docFormat === 'natl' ? 'natl' : 'intl';
        this.#cleanGarbage = cleanGarbage === true;
    }

    format(input, type) {
        if (typeof input !== 'string' || !PhoneParser.hasEnoughDigits(input)) return null;
        const { main, ext } = PhoneParser.parse(input);
        if (!main) return null;
        const country = this.#resolveCountry(main);
        if (!country) return null;
        const fmt = country === this.#country
            ? this
            : new PhoneFormatter(country, this.#docFormat, this.#cleanGarbage);
        return fmt.#formatResolved(main, ext, type);
    }

    // Explicit +CC/00 picks the country from the number. A local number uses the
    // configured default first; only an unambiguous candidate is auto-detected.
    #resolveCountry(main) {
        let clean = main.replace(/[^\d+]/g, '');
        clean = clean.startsWith('+') ? '+' + clean.slice(1).replace(/\+/g, '') : clean.replace(/\+/g, '');
        if (clean.startsWith('+') || /^00\d+$/.test(clean)) {
            if (libPhone) {
                let parsed;
                try {
                    const probe = clean.startsWith('00') ? '+' + clean.slice(2) : clean;
                    parsed = libPhone.parsePhoneNumber(probe);
                } catch {
                    parsed = undefined;
                }
                if (parsed === undefined) {
                    // Bundle crashed: use the manual calling-code path below.
                } else if (parsed?.isValid()) {
                    const country = parsed.country;
                    return COUNTRY[country] ? country : this.#country;
                } else {
                    return null;
                }
            }
            const plus = clean.startsWith('00') ? '+' + clean.slice(2) : clean;
            const code = this.#extractCallingCode(plus.slice(1));
            if (!code) return null;
            const matches = Object.keys(COUNTRY).filter(c => COUNTRY[c].code === code);
            if (!matches.length) return this.#country;
            return matches.includes(this.#country) ? this.#country : matches[0];
        }
        if (this.#toE164(main) !== null) return this.#country;
        // Auto-detect local numbers only for sufficiently long, unambiguous candidates;
        // short digit runs are usually extensions/fragments, not phones.
        if (digitCount(main) < 8) return null;
        const matches = [];
        for (const country of Object.keys(COUNTRY)) {
            if (country === this.#country) continue;
            const candidate = new PhoneFormatter(country, this.#docFormat, this.#cleanGarbage);
            if (candidate.#toE164(main) !== null) {
                matches.push(country);
                if (matches.length > 1) return null;
            }
        }
        return matches.length === 1 ? matches[0] : null;
    }

    #formatResolved(main, ext, type) {
        const e164 = this.#toE164(main);
        if (!e164 || digitCount(e164) > 15) return null;
        const formatted = this.#formatByType(e164, type);
        if (!formatted) return null;
        const out = formatted + this.#formatExtension(ext, type);
        if (!this.#isValidOutput(out, type)) return null;
        return out;
    }

    // Runtime guard: strict specs get strict validation before paste.
    // contact = E.164 (max 15 digits), web = RFC 3966 tel URI.
    #isValidOutput(out, type) {
        if (type === 'contact') return /^\+[1-9]\d{6,14}(,\d{1,6})?$/.test(out);
        if (type === 'web') return /^tel:\+[1-9]\d{6,14}(;ext=\d{1,6})?$/.test(out);
        return true;
    }

    // Numbers are replaced where they stand: surrounding text, list separators
    // and line endings survive. Nothing formattable means no action (silent).
    formatMultiple(input, type) {
        let formatted = false;
        const lines = input.split(/(\r?\n)/);
        for (let i = 0; i < lines.length; i += 2) {
            const text = lines[i];
            if (!/\d/.test(text)) continue;
            const spans = PhoneParser.findAll(text, this.#country);
            // Cleanup is opt-in and only for phone-only lines: keep words, annotations
            // and list separators; strip quote marks, stray brackets and extra '+'s.
            if (this.#cleanGarbage && spans.length === 1) {
                const only = spans[0];
                const outside = text.slice(0, only.startsAt) + text.slice(only.endsAt);
                if (!/\p{L}/u.test(outside)) {
                    let start = only.startsAt;
                    while (start > 0 && text[start - 1] === '+') start--;
                    const value = this.format(text.slice(start, only.endsAt), type);
                    if (value) { lines[i] = value; formatted = true; continue; }
                }
            }
            let result = text;
            let shift = 0;
            for (const number of spans) {
                // Stray leading '+'s belong to the number ("++7..." after a double paste).
                let start = number.startsAt;
                while (start > 0 && text[start - 1] === '+') start--;
                const original = text.slice(start, number.endsAt);
                const value = this.format(original, type);
                if (!value) continue;
                formatted = true;
                result = result.slice(0, start + shift) + value + result.slice(number.endsAt + shift);
                shift += value.length - original.length;
            }
            lines[i] = result;
        }
        return formatted ? lines.join('') : '';
    }

    #toE164(num) {
        // A '+' is only valid at the front: "+7+495..." is a double paste, not a number.
        let clean = num.replace(/[^\d+]/g, '');
        clean = clean.startsWith('+') ? '+' + clean.slice(1).replace(/\+/g, '') : clean.replace(/\+/g, '');

        if (/^00\d+$/.test(clean)) {
            const plus = '+' + clean.slice(2);
            if (libPhone) {
                try {
                    const p = libPhone.parsePhoneNumber(plus);
                    if (p?.isValid()) return p.format('E.164');
                } catch { }
            }
            clean = plus;
        }

        // National trunk prefix (0, 8, 01, 06) is not part of the number.
        let trunkStripped = false;
        const trunk = this.#cfg.nationalPrefix;
        if (!clean.startsWith('+') && trunk && clean.startsWith(trunk)) {
            const national = clean.slice(trunk.length);
            if (this.#cfg.fixedLength ? national.length === 10 : national.length >= 6 && national.length <= 14) {
                clean = national; trunkStripped = true;
            }
        }

        // Historic RU trunk forms: 77/78 need a known area code, 87 has no guard.
        if (this.#country === 'RU' && clean.length === 12 && /^(?:7[78]|87)/.test(clean)) {
            const area = clean.substring(2, 5);
            if (clean.startsWith('87') || RUSSIAN_AREA_CODES.has(area)) clean = '+7' + clean.substring(2);
        }

        if (libPhone) {
            const fromLib = this.#tryParseLib(clean);
            if (fromLib !== undefined) return fromLib;
            // The bundle is present but crashed: degrade to manual formatting
            // (same as an absent library) instead of rejecting every number.
        }
        return this.#manualNormalize(clean, trunkStripped);
    }

    // undefined = lib threw (caller falls back to manual); null = lib says invalid (reject).
    #tryParseLib(clean) {
        try {
            const parsed = libPhone.parsePhoneNumber(clean, clean.startsWith('+') ? undefined : this.#country);
            if (parsed?.isValid()) return parsed.format('E.164');
        } catch { return undefined; }
        return null;
    }

    #manualNormalize(clean, trunkStripped = false) {
        if (!clean) return null;
        const { code, nationalPrefix, fixedLength } = this.#cfg;
        const codeDigits = code.replace('+', '');

        if (clean.startsWith(code)) {
            const nationalLength = clean.length - code.length;
            return (fixedLength ? nationalLength === 10 : nationalLength >= 4 && nationalLength <= 14) ? clean : null;
        }

        if (clean.startsWith('+')) {
            const digits = clean.slice(1);
            const extracted = this.#extractCallingCode(digits);
            if (!extracted || !VALID_CODES.has(extracted)) return null;
            const nationalLength = digits.length - (extracted.length - 1);
            // +1 and +7 are fixed-length; other country tables are menu heuristics
            // and would reject valid short numbers (e.g. +81 3 xxxx xxxx).
            if ((extracted === '+1' || extracted === '+7') && nationalLength !== 10) return null;
            return nationalLength >= 4 && nationalLength <= 14 ? clean : null;
        }

        if (trunkStripped) {
            if (fixedLength ? clean.length === 10 : clean.length >= 4 && clean.length <= 14) return code + clean;
        }

        if (this.#country === 'US' || this.#country === 'CA') {
            // 10-digit NSN must not start with the trunk digit: "1202555013" is not +1 120...
            if (clean.length === 10) return clean.startsWith('1') ? null : '+1' + clean;
            if (clean.length === 11 && clean.startsWith('1')) return '+' + clean;
        }

        if (!trunkStripped && clean.startsWith(codeDigits)) {
            const national = clean.slice(codeDigits.length);
            if (this.#isValidLength(national.length)) return '+' + clean;
        }

        if (nationalPrefix && clean.startsWith(nationalPrefix)) {
            const national = clean.substring(nationalPrefix.length);
            if (national.startsWith(codeDigits) && this.#isValidLength(national.length - 1)) return '+' + national;
            if (this.#isValidLength(national.length)) return code + national;
        }

        if (this.#isValidLength(clean.length)) return code + clean;
        return null;
    }

    #extractCallingCode(digits) {
        for (let len = 3; len >= 1; len--) {
            const code = '+' + digits.substring(0, len);
            if (VALID_CODES.has(code)) return code;
        }
        return null;
    }

    #isValidLength(len) {
        const cl = this.#cfg.nationalLength;
        return Array.isArray(cl) ? cl.includes(len) : len === cl;
    }

    #formatByType(e164, type) {
        switch (type) {
            case 'contact': return e164;
            case 'document': return this.#formatDocument(e164);
            case 'gost': return this.#formatGost(e164);
            case 'web': return `tel:${e164}`;
            default: return e164;
        }
    }

    #formatDocument(e164) {
        if (libPhone) {
            try {
                const parsed = libPhone.parsePhoneNumber(e164);
                if (parsed) return this.#docFormat === 'natl' ? parsed.formatNational() : parsed.formatInternational();
            } catch { }
        }
        return this.#manualFormatDocument(e164);
    }

    #formatGost(e164) {
        if (libPhone) {
            try {
                const parsed = libPhone.parsePhoneNumber(e164);
                if (parsed) {
                    // GOST is a RU-only notation; a foreign number must not be
                    // relabeled as GOST (menu guard checks the option, not the number).
                    if (parsed.country !== 'RU') return null;
                    const num = parsed.formatNational().replace(/[^\d]/g, '');
                    if (num.length === 11 && num.startsWith('8')) {
                        return `+7 (${num.slice(1, 4)}) ${num.slice(4, 7)}-${num.slice(7, 9)}-${num.slice(9)}`;
                    }
                    return this.#manualFormatGost(e164);
                }
            } catch { }
        }
        return this.#manualFormatGost(e164);
    }

    // GOST is a RU-only notation (same rule as the lib path in #formatGost).
    // +7 is shared with KZ; KZ NSNs always start with 7, RU codes never do.
    #manualFormatGost(e164) {
        if (e164.length === 12 && e164.startsWith('+7') && e164[2] !== '7') {
            const national = e164.slice(2);
            return `+7 (${national.slice(0, 3)}) ${national.slice(3, 6)}-${national.slice(6, 8)}-${national.slice(8)}`;
        }
        return null;
    }

    #manualFormatDocument(e164) {
        const code = this.#extractCallingCode(e164.replace('+', ''));
        if (!code) return e164;
        const national = e164.slice(code.length);
        if (this.#docFormat === 'natl') {
            if (code === '+7' && national.length === 10) return `8 (${national.slice(0, 3)}) ${national.slice(3, 6)}-${national.slice(6, 8)}-${national.slice(8)}`;
            if (code === '+1' && national.length === 10) return `(${national.slice(0, 3)}) ${national.slice(3, 6)}-${national.slice(6)}`;
            const entry = Object.values(COUNTRY).find(c => c.code === code);
            // shortcut: digits are correct but trunk is glued on without area-code
            // grouping (no subnet tables here); upgrade if no-lib users complain
            return (entry?.nationalPrefix || '') + national;
        }
        if (code === '+7' && national.length === 10) return `+7 ${national.slice(0, 3)} ${national.slice(3, 6)} ${national.slice(6, 8)} ${national.slice(8)}`;
        if (code === '+1' && national.length === 10) return `+1 ${national.slice(0, 3)} ${national.slice(3, 6)} ${national.slice(6)}`;
        return `${code} ${national}`;
    }

    #formatExtension(ext, type) {
        if (!ext) return '';
        const digits = String(ext).replace(/[^\d]/g, '');
        if (digits.length < 1 || digits.length > 6) return '';
        switch (type) {
            case 'contact': return `,${digits}`;
            case 'document': return ` ${this.#extLabel} ${digits}`;
            case 'gost': return `, ${this.#extLabel} ${digits}`;
            case 'web': return `;ext=${digits}`;
            default: return `,${digits}`;
        }
    }
}

class PhoneParser {
    static parse(input) {
        if (!input || typeof input !== 'string') return { main: '', ext: null };
        let text = input.trim();
        if ((text.startsWith('"') && text.endsWith('"')) || (text.startsWith("'") && text.endsWith("'")))
            text = text.slice(1, -1);
        // Collapse whitespace before extension matching: the lazy keyword pattern is
        // catastrophic on long runs of spaces otherwise.
        text = text.replace(/\s+/g, ' ');
        const isTel = text.toLowerCase().startsWith('tel:');
        if (!isTel) text = text.replace(/^[^\d+]+/, '');
        let foundExt = /** @type {string|null} */ (null);
        for (const pattern of EXT_PATTERNS) {
            const match = text.match(pattern);
            if (match) { text = match[1].trim(); foundExt = match[2]; break; }
        }
        text = text.replace(/\s*\(\d\)\s*$/, '')
            .replace(/\s*[\(\[\{][^0-9+\)\]\}]*[\)\]\}]\s*/g, ' ')
            .replace(/^[)\]}]+|[)\]}]+$/g, '')
            .replace(/\s+/g, ' ').trim();
        if (isTel && text.toLowerCase().startsWith('tel:')) text = text.slice(4).trim();
        return { main: text, ext: foundExt };
    }

    static findAll(text, defaultCountry) {
        if (libPhone?.findPhoneNumbersInText) {
            try {
                const found = libPhone.findPhoneNumbersInText(text, defaultCountry);
                // libphonenumber can swallow the next number of a comma/semicolon
                // list as a bogus extension (>6 digits); rescanning manually handles lists.
                const bogusExt = found.some(item =>
                    (String(item.number?.ext || '').match(/\d/g) || []).length > 6);
                // libphonenumber also "finds" dates and decimals in some countries;
                // such spans must never be reformatted. A date can absorb the next
                // item as its "extension" ("21.01.2026, 22"), so check the head too.
                const usable = found.filter(item => {
                    const span = text.substring(item.startsAt, item.endsAt);
                    return !isNonPhoneText(span) && !isNonPhoneText(span.split(/[,;]/)[0]);
                });
                if (usable.length && !bogusExt) return usable.map(item => {
                    let s = item.startsAt, e = item.endsAt;
                    if (s >= 4 && text.substring(s - 4, s).toLowerCase() === 'tel:') s -= 4;
                    // lib can start a span on the separator before the number.
                    while (s < e && /\s/.test(text[s])) s++;
                    // "+7+495..." (double paste): lib starts on the second '+'.
                    const plus = text.lastIndexOf('+', s - 1);
                    if (plus !== -1 && /^\d+$/.test(text.slice(plus + 1, s)) &&
                        (plus === 0 || !/\d/.test(text[plus - 1]))) s = plus;
                    // The library already parsed an extension into the number; scanning
                    // again would swallow the next number of a list (", 8 495 ...").
                    const ext = item.number?.ext ? String(item.number.ext) : null;
                    const span = extendSpan(text, s, e, ext);
                    return { number: item.number?.number || '', ...span, originalText: text.substring(span.startsAt, span.endsAt) };
                });
            } catch { }
        }
        const results = [];
        const add = (raw, at) => {
            const { main, ext } = this.parse(raw);
            results.push({ number: main, startsAt: at, endsAt: at + raw.length, ext, originalText: raw });
        };
        // A '+' inside a number ("+7+495...") is a double paste. Mask it as a space
        // so the scanner sees one span; #toE164 removes it from the real text.
        const scan = text.replace(/\+/g, (m, at, whole) =>
            at > 0 && /\d/.test(whole[at - 1]) && /\d/.test(whole[at + 1]) ? ' ' : '+');
        const regex = new RegExp(PHONE_REGEX.source, 'gi');
        let match;
        while ((match = regex.exec(scan)) !== null) {
            if (digitCount(match[0]) < MIN_PHONE_DIGITS || isNonPhoneText(match[0])) continue;
            // Slash is both a digit separator (+7/495/...) and a list separator.
            // Split only when every slash-separated chunk is a full number.
            const chunks = [];
            const chunkRe = /[^\/]+/g;
            let chunkMatch;
            while ((chunkMatch = chunkRe.exec(match[0])) !== null) {
                const chunk = chunkMatch[0].trim();
                if (/\d/.test(chunk)) chunks.push({ text: chunk, at: match.index + chunkMatch.index + chunkMatch[0].indexOf(chunk) });
            }
            if (chunks.length > 1 && chunks.every(item => this.hasEnoughDigits(item.text))) {
                for (const item of chunks) add(item.text, item.at);
                continue;
            }
            // The core pattern can swallow "(123" without its closing ")".
            let raw = match[0];
            if (scan[match.index + raw.length] === ')' && /\(\s*\d{1,6}$/.test(raw)) raw += ')';
            add(raw, match.index);
        }
        // Same extension and bracket rules as the lib path.
        return results.map(item => {
            const span = extendSpan(text, item.startsAt, item.endsAt, item.ext);
            return { ...item, ...span, originalText: text.substring(span.startsAt, span.endsAt) };
        });
    }

    static hasEnoughDigits(input) {
        return (input.match(/\d/g) || []).length >= MIN_PHONE_DIGITS;
    }
}

const ACTION_TITLES = {
    contact: { ru: "📱 Контакты", en: "📱 Contacts", de: "📱 Kontakte", fr: "📱 Contacts", "zh-Hans": "📱 联系人", ja: "📱 連絡先", it: "📱 Contatti", es: "📱 Contactos", nl: "📱 Contacten", pl: "📱 Kontakty", "pt-BR": "📱 Contatos", ko: "📱 연락처", vi: "📱 Danh bạ", tr: "📱 Kişiler", sk: "📱 Kontakty", da: "📱 Kontakter" },
    document: { ru: "📄 Документы", en: "📄 Documents", de: "📄 Dokumente", fr: "📄 Documents", "zh-Hans": "📄 文档", ja: "📄 文書", it: "📄 Documenti", es: "📄 Documentos", nl: "📄 Documenten", pl: "📄 Dokumenty", "pt-BR": "📄 Documentos", ko: "📄 문서", vi: "📄 Tài liệu", tr: "📄 Belgeler", sk: "📄 Dokumenty", da: "📄 Dokumenter" },
    gost: { ru: "🇷🇺 ГОСТ", en: "🇷🇺 GOST", de: "🇷🇺 GOST", fr: "🇷🇺 GOST", "zh-Hans": "🇷🇺 ГОСТ", ja: "🇷🇺 GOST", it: "🇷🇺 GOST", es: "🇷🇺 GOST", nl: "🇷🇺 GOST", pl: "🇷🇺 GOST", "pt-BR": "🇷🇺 GOST", ko: "🇷🇺 GOST", vi: "🇷🇺 GOST", tr: "🇷🇺 GOST", sk: "🇷🇺 GOST", da: "🇷🇺 GOST" },
    web: { ru: "🌐 Веб", en: "🌐 Web", de: "🌐 Web", fr: "🌐 Web", "zh-Hans": "🌐 网页", ja: "🌐 ウェブ", it: "🌐 Web", es: "🌐 Web", nl: "🌐 Web", pl: "🌐 Sieć", "pt-BR": "🌐 Web", ko: "🌐 웹", vi: "🌐 Web", tr: "🌐 Web", sk: "🌐 Web", da: "🌐 Web" }
};

const ACTION_ICONS = {
    contact: "iconify:tabler:address-book",
    document: "iconify:tabler:file-text",
    gost: "iconify:tabler:phone-spark",
    web: "iconify:tabler:world"
};

function makeAction(type) {
    return {
        title: ACTION_TITLES[type],
        icon: ACTION_ICONS[type],
        code: function (input, options) {
            const text = normalizeText(input?.text);
            if (text.length > MAX_INPUT_LENGTH) return;
            if (type === 'gost' && normalizeCountry(options?.country) !== 'RU') return;
            try {
                const country = normalizeCountry(options?.country);
                let fmt = options?.docFormat || 'intl';
                if (type === 'document' && popclip.modifiers?.option) fmt = fmt === 'intl' ? 'natl' : 'intl';
                const result = new PhoneFormatter(country, fmt, options?.cleanGarbage === true).formatMultiple(text, type);
                if (result) {
                    if (popclip.showSuccess) popclip.showSuccess();
                    return result;
                }
            } catch { }
            return undefined;
        }
    };
}

// Dynamic actions: only the formats enabled in Settings appear.
// GOST is a RU-only notation: it is shown when the country is RU and the
// selection actually holds an RU-formattable number (a foreign number under
// RU would otherwise show a menu item that silently does nothing).
const FORMATS = ['contact', 'document', 'gost', 'web'];
const FORMAT_OPTIONS = {
    contact: 'showContact',
    document: 'showDocument',
    web: 'showWeb'
};

function enabledFormats(options, text) {
    const country = normalizeCountry(options?.country);
    const clean = options?.cleanGarbage === true;
    return FORMATS.filter(type => {
        if (type !== 'gost') return options?.[FORMAT_OPTIONS[type]] !== false;
        return country === 'RU' && new PhoneFormatter('RU', 'intl', clean).formatMultiple(text, 'gost') !== '';
    });
}

function populateActions(input, options) {
    const text = normalizeText(input?.text);
    if (text.length > MAX_INPUT_LENGTH) return;
    const country = normalizeCountry(options?.country);
    const clean = options?.cleanGarbage === true;
    // Gate on "can this actually be formatted?", not on "does it look like digits":
    // dates, times and IPs otherwise produce menu items that all return null.
    if (new PhoneFormatter(country, 'intl', clean).formatMultiple(text, 'contact') === '') return;
    const enabled = enabledFormats(options, text);
    if (!enabled.length) return;
    if (enabled.length === 1) return makeAction(enabled[0]);
    return [{
        title: {
            ru: "📞 Телефон", en: "📞 Phone", de: "📞 Telefon", fr: "📞 Téléphone",
            "zh-Hans": "📞 电话", ja: "📞 電話", it: "📞 Telefono", es: "📞 Teléfono",
            nl: "📞 Telefoon", pl: "📞 Telefon", "pt-BR": "📞 Telefone", ko: "📞 전화",
            vi: "📞 Điện thoại", tr: "📞 Telefon", sk: "📞 Telefón", da: "📞 Telefon"
        },
        icon: "iconify:tabler:phone-check",
        submenu: enabled.map(makeAction)
    }];
}

module.exports = {
    actions: populateActions,
    // exported for tests only; PopClip only consumes `actions`
    VALID_CODES,
    COUNTRY,
    EXT_LABEL,
    EXT_KEYWORDS,
    PHONE_REGEX,
    PhoneFormatter,
    PhoneParser
};
