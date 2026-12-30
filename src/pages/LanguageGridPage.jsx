import { useNavigate } from 'react-router-dom'
import { useLanguageStatus } from '../hooks/useLanguageStatus.js'
import LanguageBadge from '../components/LanguageBadge.jsx'
import { LANGUAGE_BADGES, FAMILY_COLOURS } from '../languageBadges.js'
import lenguaxLogo from '../assets/lenguax-logo-trimmed.png'

export default function LanguageGridPage() {
  const navigate = useNavigate()
  const languages = useLanguageStatus()

  const active    = languages.filter(l => l.status !== 'coming_soon')
  const comingSoon = languages.filter(l => l.status === 'coming_soon')

  return (
    <div className="brand-page min-h-screen bg-gray-50 flex flex-col items-center py-12 px-6">
      <div className="w-full max-w-3xl">
        <div className="flex items-start justify-between gap-6 mb-10">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Interactive Phonemic Charts</h1>
            <p className="text-gray-500 mt-1">Select a language to explore its sound system</p>
          </div>
          <img src={lenguaxLogo} alt="Lenguax" className="w-[100px] h-auto shrink-0" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-10">
          {active.map(({ code, name }) => (
            <button
              key={code}
              onClick={() => navigate(`/${code}`)}
              style={familyEdge(code, 5)}
              className="flex flex-col items-center gap-2 p-5 bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:border-sky-300 transition-all group"
            >
              <LanguageBadge code={code} size="md" className="group-hover:scale-110 transition-transform" />
              <span className="text-sm font-semibold text-gray-700 text-center leading-tight">{name}</span>
              <FamilyName code={code} className="text-[11px]" />
            </button>
          ))}
        </div>

        {comingSoon.length > 0 && (
          <>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">Coming soon</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {comingSoon.map(({ code, name }) => (
                <div
                  key={code}
                  style={familyEdge(code, 4)}
                  className="flex flex-col items-center gap-1.5 p-4 bg-white rounded-xl border border-gray-100 opacity-50 select-none"
                >
                  <LanguageBadge code={code} size="sm" className="grayscale" />
                  <span className="text-xs text-gray-500 text-center leading-tight">{name}</span>
                  <FamilyName code={code} className="text-[10px]" />
                </div>
              ))}
            </div>
          </>
        )}

        <p className="text-xs text-gray-300 text-center mt-12">
          © Lenguax English Language Training, Testing & Research Ltd. · lenguax.com
        </p>
      </div>
    </div>
  )
}

// Language family shown as a coloured top edge on the card, named underneath,
// so the colour never carries the meaning alone
function familyColour(code) {
  return FAMILY_COLOURS[LANGUAGE_BADGES[code]?.family]
}

function familyEdge(code, px) {
  const colour = familyColour(code)
  return colour ? { borderTop: `${px}px solid ${colour}` } : undefined
}

function FamilyName({ code, className }) {
  const family = LANGUAGE_BADGES[code]?.family
  if (!family) return null
  return (
    <span className={`font-semibold uppercase tracking-wider ${className}`} style={{ color: familyColour(code) }}>
      {family}
    </span>
  )
}
