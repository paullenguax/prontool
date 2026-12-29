// Language badges replace country flags: one flag can't stand for a language
// spoken in many countries (Mandarin, Arabic), so every chart uses the same system.
// tag: BCP 47 (ISO 639 language + ISO 3166 region only where learners choose
// between national varieties: English, Spanish, French, Portuguese).
// name: the language's own name for itself, in its own script.
export const LANGUAGE_BADGES = {
  english:            { tag: 'en-GB', name: 'English' },
  american_english:   { tag: 'en-US', name: 'English' },
  australian_english: { tag: 'en-AU', name: 'English' },
  spanish:            { tag: 'es-ES', name: 'Español' },
  french:             { tag: 'fr-FR', name: 'Français' },
  italian:            { tag: 'it',    name: 'Italiano' },
  turkish:            { tag: 'tr',    name: 'Türkçe' },
  russian:            { tag: 'ru',    name: 'Русский' },
  portuguese:         { tag: 'pt-BR', name: 'Português' },
  mandarin:           { tag: 'zh',    name: '中文' },
  japanese:           { tag: 'ja',    name: '日本語' },
  arabic:             { tag: 'ar',    name: 'العربية' },
  hindi:              { tag: 'hi',    name: 'हिन्दी' },
  korean:             { tag: 'ko',    name: '한국어' },
}
