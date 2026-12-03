import { useEffect, useState } from 'react'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../firebase.js'
import { LANGUAGE_DATA } from '../languages.js'

// Language status is set by the admin toggles in RaterSystemNew
// (Firestore pronunciation_config/status: "active" | "coming_soon").
let cached = null

export function useLanguageStatus() {
  const [overrides, setOverrides] = useState(cached ?? {})
  useEffect(() => {
    if (cached) return
    getDoc(doc(db, 'pronunciation_config', 'status'))
      .then(snap => { cached = snap.exists() ? snap.data() : {}; setOverrides(cached) })
      .catch(() => {})
  }, [])
  return Object.entries(LANGUAGE_DATA).map(([code, lang]) => ({
    code,
    ...lang,
    status: overrides[code] ?? lang.status ?? 'active',
  }))
}
