// Flag SVGs (from the MIT-licensed flag-icons package) — emoji flags don't
// render on Windows, so the chart shows these images instead.
const files = import.meta.glob('./assets/flags/*.svg', { eager: true, query: '?url', import: 'default' })

// "🇬🇧" → "gb"
function emojiToCode(emoji) {
  return [...(emoji || '')]
    .map(ch => String.fromCharCode(ch.codePointAt(0) - 0x1f1e6 + 97))
    .join('')
}

export function flagUrl(emoji) {
  return files[`./assets/flags/${emojiToCode(emoji)}.svg`] || null
}
