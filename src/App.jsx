import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useMotionValueEvent, useScroll, useSpring } from 'motion/react'
import Lenis from 'lenis'
import { Menu, X } from 'lucide-react'
import Hero from './sections/Hero'
import About from './sections/About'
import Projects from './sections/Projects'
import NexCore, { WhatsappIcon } from './sections/NexCore'
import { FeaturedPreview, HireBand } from './sections/Home'
import { Contact, Experience, OtherProjects, Skills } from './sections/Rest'
import { Footer, NextPage } from './components/PageEnd'
import { ease } from './components/ui'
import { Link, pages, scroller, scrollToEl, scrollToTop, useRoute } from './router'
import { LangProvider, useData, useLang } from './i18n'

const pageViews = {
  inicio: () => (
    <>
      <Hero />
      <About />
      <FeaturedPreview />
      <HireBand />
      <NextPage to="proyectos" hint={{ es: 'los casos completos', en: 'the full case studies' }} />
    </>
  ),
  proyectos: () => (
    <>
      <Projects />
      <OtherProjects />
      <NextPage to="experiencia" />
    </>
  ),
  experiencia: () => (
    <>
      <Experience />
      <Skills />
      <NextPage to="nexcore" hint={{ es: 'mi empresa freelance', en: 'my freelance company' }} />
    </>
  ),
  nexcore: () => (
    <>
      <NexCore />
      <NextPage to="contacto" />
    </>
  ),
  contacto: () => <Contact />,
}

/** Selector ES / EN del menú. */
function LangSwitch({ className = '' }) {
  const { lang, setLang, t } = useLang()
  return (
    <div role="group" aria-label={t('Idioma', 'Language')} translate="no" className={`relative flex rounded-full border border-white/15 p-0.5 font-mono text-[12px] ${className}`}>
      {['es', 'en'].map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`relative rounded-full px-2.5 py-1.5 uppercase transition-colors ${lang === l ? 'text-ink' : 'text-paper/65 hover:text-paper'}`}
        >
          {lang === l && (
            <motion.span layoutId="lang-pill" className="absolute inset-0 rounded-full bg-paper" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
          )}
          <span className="relative">{l}</span>
        </button>
      ))}
    </div>
  )
}

function Nav({ page }) {
  const { lang, t } = useLang()
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 40)
    setHidden(y > 500 && y > prev && !open)
  })
  useEffect(() => { setOpen(false); setHidden(false) }, [page])
  const main = pages.filter((p) => p.id !== 'inicio' && p.id !== 'contacto')

  return (
    <>
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: hidden ? -90 : 0 }}
        transition={{ duration: 0.5, ease }}
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6"
      >
        <nav className={`mx-auto flex max-w-[1400px] items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 md:px-5 ${scrolled || page !== 'inicio' ? 'border border-white/10 bg-ink/70 backdrop-blur-xl' : 'border border-transparent'}`}>
          <Link to="inicio" className="flex items-center gap-2 text-[15px] font-semibold tracking-tight">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-paper font-serif text-[17px] italic text-ink">da</span>
            <span className="hidden sm:inline" translate="no">Diedereich Alemán</span>
          </Link>
          <div className="hidden items-center gap-1 md:flex">
            {main.map((p) => (
              <Link key={p.id} to={p.id} className={`relative rounded-full px-4 py-2 text-[14px] transition-colors ${page === p.id ? 'text-paper' : 'text-paper/65 hover:text-paper'}`}>
                {page === p.id && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-white/10" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                )}
                <span className="relative">{p.label[lang]}</span>
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <LangSwitch />
            <Link to="contacto" className={`hidden rounded-full px-4 py-2 text-[14px] font-medium transition-colors md:inline-block ${page === 'contacto' ? 'bg-accent text-ink' : 'bg-paper text-ink hover:bg-accent'}`}>{t('Contacto', 'Contact')}</Link>
            <button aria-label={open ? t('Cerrar menú', 'Close menu') : t('Abrir menú', 'Open menu')} onClick={() => setOpen((o) => !o)} className="grid h-9 w-9 place-items-center rounded-full border border-white/15 md:hidden">
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </motion.header>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease }}
            className="fixed inset-0 z-40 flex flex-col justify-end bg-ink px-6 pb-14 md:hidden"
          >
            {pages.map((p, i) => (
              <motion.div key={p.id} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 + i * 0.06, ease }}>
                <Link to={p.id} className={`flex items-baseline justify-between border-b hairline py-4 text-[40px] font-semibold tracking-[-0.04em] ${page === p.id ? 'text-accent' : ''}`}>
                  {p.label[lang]}
                  <span className="font-mono text-[12px] text-dim">0{i + 1}</span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

/** Curtain that wipes away when a new page arrives, showing the page name. */
function Curtain({ label }) {
  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-[80] flex items-center justify-center bg-ink-3"
      initial={{ clipPath: 'inset(0 0 0% 0)' }}
      animate={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.85, delay: 0.35, ease: [0.76, 0, 0.24, 1] }}
    >
      <motion.span
        className="font-serif text-[clamp(48px,9vw,120px)] italic text-paper"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: [0, 1, 1, 0], y: [30, 0, 0, -30] }}
        transition={{ duration: 0.9, times: [0, 0.3, 0.7, 1], ease }}
      >
        {label}
      </motion.span>
      <motion.span
        className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-accent"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.5, ease }}
      />
    </motion.div>
  )
}

function WhatsappFab() {
  const [hover, setHover] = useState(false)
  const { whatsapp } = useData()
  const { t } = useLang()
  return (
    <motion.a
      href={whatsapp.href}
      target="_blank"
      rel="noreferrer"
      aria-label={t('Escríbeme por WhatsApp', 'Message me on WhatsApp')}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.8, type: 'spring', stiffness: 260, damping: 18 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
      onHoverStart={() => setHover(true)}
      onHoverEnd={() => setHover(false)}
      className="fixed bottom-5 right-5 z-[65] flex items-center md:bottom-7 md:right-7"
    >
      <AnimatePresence>
        {hover && (
          <motion.span
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            transition={{ duration: 0.25, ease }}
            className="mr-3 hidden whitespace-nowrap rounded-full border border-white/10 bg-ink/90 px-4 py-2 text-[14px] backdrop-blur md:block"
          >
            {t('¿Hablamos?', "Let's talk?")} <span className="text-muted">{t('Escríbeme por WhatsApp', 'Message me on WhatsApp')}</span>
          </motion.span>
        )}
      </AnimatePresence>
      <span className="relative grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,.7)]">
        <motion.span
          className="absolute inset-0 rounded-full border-2 border-[#25d366]"
          animate={{ scale: [1, 1.6], opacity: [0.6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
        />
        <WhatsappIcon className="h-7 w-7" />
      </span>
    </motion.a>
  )
}

export default function App() {
  return (
    <LangProvider>
      <Site />
    </LangProvider>
  )
}

function Site() {
  const { lang } = useLang()
  const route = useRoute()
  const first = useRef(true)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const l = new Lenis({ lerp: 0.1 })
    scroller.lenis = l
    let raf
    const loop = (t) => { l.raf(t); raf = requestAnimationFrame(loop) }
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); l.destroy(); scroller.lenis = null }
  }, [])

  // Page titles, for the browser tab.
  useEffect(() => {
    const p = pages.find((x) => x.id === route.page)
    document.title = route.page === 'inicio' ? 'Diedereich Alemán — Backend, Web & IoT' : `${p.label[lang]} — Diedereich Alemán`
  }, [route.page, lang])

  // Scroll to a project when the link points at one (e.g. #vitaltrace).
  useEffect(() => {
    if (!route.target) return
    const t = setTimeout(() => scrollToEl(document.getElementById(route.target)), first.current ? 300 : 1300)
    return () => clearTimeout(t)
  }, [route])

  useEffect(() => { first.current = false }, [])

  const View = pageViews[route.page]
  const label = pages.find((p) => p.id === route.page).label[lang]

  return (
    <MotionConfig reducedMotion="user">
      <div className="grain">
        <motion.div className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-accent" style={{ scaleX: progress }} />
        <Nav page={route.page} />
        <AnimatePresence mode="wait" initial={false} onExitComplete={() => scrollToTop(true)}>
          <motion.main
            key={route.page}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.01 } }}
            exit={{ opacity: 0, y: -24, transition: { duration: 0.35, ease } }}
          >
            {!first.current && <Curtain label={label} />}
            <View />
            <Footer />
          </motion.main>
        </AnimatePresence>
        <WhatsappFab />
      </div>
    </MotionConfig>
  )
}
