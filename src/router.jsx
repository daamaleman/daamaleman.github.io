import { useEffect, useState } from 'react'

/**
 * A tiny hash router. Each page is a plain #name (e.g. #proyectos), so links
 * can be shared and the browser back button works. Project ids also work as
 * links: #vitaltrace opens the Proyectos page and scrolls to that project.
 */
// Los ids (el hash) son fijos; la etiqueta cambia con el idioma: p.label[lang].
export const pages = [
  { id: 'inicio', label: { es: 'Inicio', en: 'Home' } },
  { id: 'proyectos', label: { es: 'Proyectos', en: 'Projects' } },
  { id: 'experiencia', label: { es: 'Experiencia', en: 'Experience' } },
  { id: 'nexcore', label: { es: 'NexCore', en: 'NexCore' } },
  { id: 'contacto', label: { es: 'Contacto', en: 'Contact' } },
]

const aliases = {
  vitaltrace: 'proyectos',
  pio: 'proyectos',
  mypetmatch: 'proyectos',
  solmaforo: 'proyectos',
  habilidades: 'experiencia',
}

export function parseHash(hash) {
  const name = decodeURIComponent((hash || '').replace(/^#/, '')) || 'inicio'
  if (pages.some((p) => p.id === name)) return { page: name, target: null }
  if (aliases[name]) return { page: aliases[name], target: name }
  return { page: 'inicio', target: null }
}

export function useRoute() {
  const [route, setRoute] = useState(() => parseHash(window.location.hash))
  useEffect(() => {
    const onChange = () => setRoute(parseHash(window.location.hash))
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}

export function go(name) {
  if (window.location.hash === `#${name}`) window.dispatchEvent(new HashChangeEvent('hashchange'))
  else window.location.hash = name
}

/** Shared smooth-scroll handle, set by App once Lenis starts. */
export const scroller = { lenis: null }

export function scrollToTop(immediate = true) {
  if (scroller.lenis) scroller.lenis.scrollTo(0, { immediate, force: true })
  else window.scrollTo(0, 0)
}

export function scrollToEl(el, offset = -90) {
  if (!el) return
  if (scroller.lenis) scroller.lenis.scrollTo(el, { offset, duration: 1.2, force: true })
  else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset, behavior: 'smooth' })
}

export function Link({ to, className = '', children, ...rest }) {
  return (
    <a
      href={`#${to}`}
      onClick={(e) => { e.preventDefault(); go(to) }}
      className={className}
      {...rest}
    >
      {children}
    </a>
  )
}
