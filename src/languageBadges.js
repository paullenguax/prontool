// Language badges replace country flags: one flag can't stand for a language
// spoken in many countries (Mandarin, Arabic), so every chart uses the same system.
// tag: BCP 47 (ISO 639 language + ISO 3166 region only where learners choose
// between national varieties: English, Spanish, French, Portuguese).
// name: the language's own name for itself, in its own script.
// family: language family; its colour edges the card on the home page.
export const LANGUAGE_BADGES = {
  english:            { tag: 'en-GB', name: 'English', family: 'Germanic' },
  american_english:   { tag: 'en-US', name: 'English', family: 'Germanic' },
  australian_english: { tag: 'en-AU', name: 'English', family: 'Germanic' },
  spanish:            { tag: 'es-ES', name: 'Español', family: 'Romance' },
  french:             { tag: 'fr-FR', name: 'Français', family: 'Romance' },
  italian:            { tag: 'it',    name: 'Italiano', family: 'Romance' },
  turkish:            { tag: 'tr',    name: 'Türkçe', family: 'Turkic' },
  russian:            { tag: 'ru',    name: 'Русский', family: 'Slavic' },
  portuguese:         { tag: 'pt-BR', name: 'Português', family: 'Romance' },
  mandarin:           { tag: 'zh',    name: '中文', family: 'Sino-Tibetan' },
  japanese:           { tag: 'ja',    name: '日本語', family: 'Japonic' },
  arabic:             { tag: 'ar',    name: 'العربية', family: 'Semitic' },
  hindi:              { tag: 'hi',    name: 'हिन्दी', family: 'Indo-Aryan' },
  korean:             { tag: 'ko',    name: '한국어', family: 'Koreanic' },
}

// Muted so they sit beside the brand blue; Germanic is the brand blue itself.
export const FAMILY_COLOURS = {
  'Germanic':     '#00528C',
  'Romance':      '#B5523B',
  'Slavic':       '#7A3E6E',
  'Turkic':       '#1F7A78',
  'Semitic':      '#6B7A2A',
  'Indo-Aryan':   '#C08A1E',
  'Sino-Tibetan': '#A8323E',
  'Japonic':      '#3D4E9A',
  'Koreanic':     '#4F6272',
}
