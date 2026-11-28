import { useLayoutEffect, useRef, useState } from 'react'

// Scales its child down (never up) so it fits the available width.
// Used for side-by-side comparison and narrow iframe embeds.
export default function FitToWidth({ children }) {
  const outer = useRef(null)
  const inner = useRef(null)
  const [fit, setFit] = useState({ scale: 1, height: undefined })

  useLayoutEffect(() => {
    const measure = () => {
      if (!outer.current || !inner.current) return
      const avail = outer.current.clientWidth
      const w = inner.current.scrollWidth
      const h = inner.current.scrollHeight
      const scale = w > 0 ? Math.min(1, avail / w) : 1
      setFit({ scale, height: h * scale })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(outer.current)
    ro.observe(inner.current)
    return () => ro.disconnect()
  }, [])

  return (
    <div ref={outer} style={{ width: '100%', height: fit.height, overflow: 'hidden' }}>
      <div
        ref={inner}
        style={{ width: 'max-content', transform: `scale(${fit.scale})`, transformOrigin: 'top left' }}
      >
        {children}
      </div>
    </div>
  )
}
