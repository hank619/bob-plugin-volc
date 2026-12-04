/**
 * Bob 语言代码 <-> 火山机器翻译语言代码映射
 * 火山文档语言表：ISO 639-1 / BCP-47，共 32 种
 */

// Bob -> 火山
var langMap = {
  "zh-Hans": "zh",
  "zh-Hant": "zh-Hant",
  en: "en",
  ja: "ja",
  ko: "ko",
  fr: "fr",
  de: "de",
  es: "es",
  pt: "pt",
  ru: "ru",
  ar: "ar",
  it: "it",
  nl: "nl",
  pl: "pl",
  ro: "ro",
  sv: "sv",
  da: "da",
  no: "nb", // Bob 用 no，火山用 nb（书面挪威语）
  fi: "fi",
  hu: "hu",
  cs: "cs",
  hr: "hr",
  el: "el",
  he: "he",
  tr: "tr",
  uk: "uk",
  th: "th",
  vi: "vi",
  id: "id",
  ms: "ms",
  tl: "tl",
  hi: "hi",
};

// 火山 -> Bob（用于回填 detected_source_language）
var reverseLangMap = {
  zh: "zh-Hans",
  "zh-Hant": "zh-Hant",
  en: "en",
  ja: "ja",
  ko: "ko",
  fr: "fr",
  de: "de",
  es: "es",
  pt: "pt",
  ru: "ru",
  ar: "ar",
  it: "it",
  nl: "nl",
  pl: "pl",
  ro: "ro",
  sv: "sv",
  da: "da",
  nb: "no",
  fi: "fi",
  hu: "hu",
  cs: "cs",
  hr: "hr",
  el: "el",
  he: "he",
  tr: "tr",
  uk: "uk",
  th: "th",
  vi: "vi",
  id: "id",
  ms: "ms",
  tl: "tl",
  hi: "hi",
};

var supportLanguages = [
  "auto",
  "zh-Hans",
  "zh-Hant",
  "en",
  "ja",
  "ko",
  "fr",
  "de",
  "es",
  "pt",
  "ru",
  "ar",
  "it",
  "nl",
  "pl",
  "ro",
  "sv",
  "da",
  "no",
  "fi",
  "hu",
  "cs",
  "hr",
  "el",
  "he",
  "tr",
  "uk",
  "th",
  "vi",
  "id",
  "ms",
  "tl",
  "hi",
];

/**
 * 将 Bob 语言代码转为火山语言代码
 * @param {string} bobLang
 * @returns {string|undefined}
 */
function toVolcLang(bobLang) {
  if (!bobLang || bobLang === "auto") {
    return undefined;
  }
  return langMap[bobLang];
}

/**
 * 将火山语言代码转为 Bob 语言代码
 * @param {string} volcLang
 * @param {string} fallback
 * @returns {string}
 */
function toBobLang(volcLang, fallback) {
  if (!volcLang) {
    return fallback;
  }
  return reverseLangMap[volcLang] || fallback;
}

module.exports = {
  langMap: langMap,
  reverseLangMap: reverseLangMap,
  supportLanguages: supportLanguages,
  toVolcLang: toVolcLang,
  toBobLang: toBobLang,
};
