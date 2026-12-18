import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import * as raw from './data'

/**
 * Idioma del sitio (es / en).
 * - Los textos de data.js que cambian con el idioma se escriben como { es, en }.
 * - En los componentes: const { t } = useLang(); t('Hola', 'Hello').
 * - En /en/ abre en inglés. En / se usa la elección guardada o, la primera vez, el idioma del navegador.
 */
const KEY = 'lang'
const LangContext = createContext(null)

// La página /en/ (en/index.html) siempre abre en inglés.
const isEnPath = () => /\/en(\/|\/index\.html)?$/.test(window.location.pathname)

function initialLang() {
  if (isEnPath()) return 'en'
  try {
    const saved = localStorage.getItem(KEY)
    if (saved === 'es' || saved === 'en') return saved
  } catch { /* storage bloqueado */ }
  const nav = (navigator.languages?.[0] || navigator.language || 'es').toLowerCase()
  return nav.startsWith('es') ? 'es' : 'en'
}

/** Recorre el valor y reemplaza cada { es, en } por el texto del idioma elegido. */
function localize(value, lang) {
  if (Array.isArray(value)) return value.map((v) => localize(v, lang))
  if (value && typeof value === 'object') {
    const keys = Object.keys(value)
    if (keys.length === 2 && 'es' in value && 'en' in value) return value[lang]
    return Object.fromEntries(keys.map((k) => [k, localize(value[k], lang)]))
  }
  return value
}

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    try { localStorage.setItem(KEY, lang) } catch { /* storage bloqueado */ }
  }, [lang])

  const value = useMemo(() => {
    const data = localize({ ...raw }, lang)
    return {
      lang,
      setLang: setLangState,
      toggle: () => setLangState((l) => (l === 'es' ? 'en' : 'es')),
      t: (es, en) => (lang === 'en' ? en : es),
      data,
    }
  }, [lang])

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang() {
  return useContext(LangContext)
}

/** Contenido de data.js ya traducido al idioma actual. */
export function useData() {
  return useContext(LangContext).data
}
