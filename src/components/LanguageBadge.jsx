import { LANGUAGE_BADGES } from '../languageBadges.js'
import './LanguageBadge.css'

// Brand-blue tile: language tag (EN-GB, ZH…) over the language's own name.
// size: 'lg' (chart side panel), 'md' (home grid), 'sm' (coming soon)
export default function LanguageBadge({ code, size = 'md', className = '' }) {
  const badge = LANGUAGE_BADGES[code]
  if (!badge) return null
  return (
    <div className={`lang-badge lang-badge--${size} ${className}`} aria-hidden="true">
      <span className="lang-badge-tag">{badge.tag.toUpperCase()}</span>
      <span className="lang-badge-name" lang={badge.tag} dir="auto">{badge.name}</span>
    </div>
  )
}
