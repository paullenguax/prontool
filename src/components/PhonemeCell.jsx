import React, { useState, useCallback, useMemo, forwardRef } from 'react'

function parseHighlight(highlighted, example) {
  if (!highlighted) return { word: example || '', parts: null }
  const clean = (example || '').replace(/\s*\([^)]*\).*$/, '').trim().split(/\s+/)[0] || example || ''
  const translit = highlighted.replace(/[\[\]]/g, '')
  const word = clean !== translit ? clean : translit
  const parts = highlighted.split(/[\[\]]/)
  return { word, parts }
}

const PhonemeCell = forwardRef(function PhonemeCell({
  ipa, example, highlighted, description, needsSchwa,
  language, voice, play, playing, subtype = 'oral', compact = false,
  isFocused, onFocus,
}, ref) {
  const isPlaying = playing?.lang === language && playing?.id === ipa && playing?.type === 'phoneme'
  const isWordPlaying = playing?.lang === language && playing?.id === example && playing?.type === 'word'
  const [showSchwa, setShowSchwa] = useState(false)
  const [wordActive, setWordActive] = useState(false)
  const [tooltip, setTooltip] = useState(false)

  const { word, parts } = useMemo(() => parseHighlight(highlighted, example), [highlighted, example])

  const handlePhoneme = useCallback(() => {
    play(language, 'phoneme', ipa, voice)
    if (needsSchwa) {
      setShowSchwa(true)
      setTimeout(() => setShowSchwa(false), 800)
    }
  }, [play, language, ipa, voice, needsSchwa])

  const handleWord = useCallback(() => {
    play(language, 'word', example, voice)
    setWordActive(true)
    setTimeout(() => setWordActive(false), 700)
  }, [play, language, example, voice])

  const cls = [
    'phoneme-cell',
    `cell--${subtype}`,
    isPlaying ? 'phoneme-cell--playing' : '',
    isFocused ? 'phoneme-cell--kbd-focus' : '',
  ].filter(Boolean).join(' ')

  return (
    <div
      ref={ref}
      className={cls}
      tabIndex={isFocused ? 0 : -1}
      onFocus={onFocus}
      onPointerEnter={() => setTooltip(true)}
      onPointerLeave={() => setTooltip(false)}
      role="button"
      aria-label={`${ipa}${example ? ', ' + example : ''}`}
    >
      {tooltip && description && (
        <div className="cell-tooltip">
          <span className="cell-tooltip-ipa">{ipa}</span>{description}
        </div>
      )}

      <button
        className="cell-ipa-btn"
        onClick={handlePhoneme}
        tabIndex={-1}
        aria-label={`Play ${ipa}`}
      >
        <span className="cell-ipa">{ipa}</span>
        {needsSchwa && (
          <span className="cell-schwa" style={{ opacity: showSchwa ? 1 : 0 }}>ə</span>
        )}
      </button>

      {!compact && example && subtype !== 'tone' && (
        <>
          <div className="cell-divider" />
          <button
            className="cell-word-btn"
            onClick={handleWord}
            tabIndex={-1}
            aria-label={`Play word ${word}`}
          >
            <span className="cell-word" style={{ opacity: wordActive ? 0.55 : 1 }}>
              {parts
                ? parts.map((p, i) =>
                    i % 2 === 1
                      ? <span key={i} className="cell-word-hl" style={{ color: (wordActive || isWordPlaying) ? '#e11d48' : 'inherit' }}>{p}</span>
                      : <span key={i}>{p}</span>
                  )
                : word
              }
            </span>
          </button>
        </>
      )}
    </div>
  )
})

export default PhonemeCell
