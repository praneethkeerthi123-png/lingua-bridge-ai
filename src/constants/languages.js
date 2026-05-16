export const AUTO_LANGUAGE = {
  code: 'auto',
  name: 'Auto detect',
  nativeName: 'Auto',
  region: 'Smart detection',
}

export const LANGUAGES = [
  { code: 'en', name: 'English', nativeName: 'English', region: 'Global' },
  { code: 'es', name: 'Spanish', nativeName: 'Espanol', region: 'Spain, LATAM' },
  { code: 'fr', name: 'French', nativeName: 'Francais', region: 'France' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', region: 'Germany' },
  { code: 'it', name: 'Italian', nativeName: 'Italiano', region: 'Italy' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Portugues', region: 'Portugal, Brazil' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', region: 'India' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', region: 'India' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', region: 'India' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', region: 'India, Bangladesh' },
  { code: 'zh', name: 'Chinese', nativeName: '中文', region: 'China' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', region: 'Japan' },
  { code: 'ko', name: 'Korean', nativeName: '한국어', region: 'Korea' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', region: 'MENA' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский', region: 'Russia' },
  { code: 'tr', name: 'Turkish', nativeName: 'Turkce', region: 'Turkey' },
  { code: 'nl', name: 'Dutch', nativeName: 'Nederlands', region: 'Netherlands' },
  { code: 'sv', name: 'Swedish', nativeName: 'Svenska', region: 'Sweden' },
  { code: 'id', name: 'Indonesian', nativeName: 'Bahasa Indonesia', region: 'Indonesia' },
  { code: 'vi', name: 'Vietnamese', nativeName: 'Tieng Viet', region: 'Vietnam' },
]

export const SOURCE_LANGUAGES = [AUTO_LANGUAGE, ...LANGUAGES]

export const getLanguageByCode = (code) =>
  SOURCE_LANGUAGES.find((language) => language.code === code) ?? AUTO_LANGUAGE

export const getLanguageName = (code) => getLanguageByCode(code).name

export const getSpeechLocale = (code) => {
  const locales = {
    en: 'en-US',
    es: 'es-ES',
    fr: 'fr-FR',
    de: 'de-DE',
    it: 'it-IT',
    pt: 'pt-BR',
    hi: 'hi-IN',
    te: 'te-IN',
    ta: 'ta-IN',
    bn: 'bn-IN',
    zh: 'zh-CN',
    ja: 'ja-JP',
    ko: 'ko-KR',
    ar: 'ar-SA',
    ru: 'ru-RU',
    tr: 'tr-TR',
    nl: 'nl-NL',
    sv: 'sv-SE',
    id: 'id-ID',
    vi: 'vi-VN',
  }

  return locales[code] ?? 'en-US'
}
