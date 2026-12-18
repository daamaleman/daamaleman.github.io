import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { MaskLines, Magnetic, ease } from '../components/ui'
import { languages } from '../data'
import { useData, useLang } from '../i18n'
import { Link } from '../router'

const rotatorWords = {
  es: ['APIs REST', 'apps web', 'apps móviles', 'prototipos IoT'],
  en: ['REST APIs', 'web apps', 'mobile apps', 'IoT prototypes'],
}

function Rotator() {
  const { lang } = useLang()
  const words = rotatorWords[lang]
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % words.length), 2200)
    return () => clearInterval(t)
  }, [])
  return (
    <span className="relative inline-flex h-[1.15em] overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={words[i]}
          className="inline-block whitespace-nowrap font-serif italic text-accent"
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.6, ease }}
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

/** A signal line — part heartbeat, part sensor reading. */
function TraceLine() {
  const d =
    'M0 80 L220 80 L250 80 L262 40 L276 122 L290 18 L304 104 L316 80 L520 80 C 600 80, 640 46, 720 46 S 840 112, 920 112 S 1040 60, 1120 60 L1180 60 L1192 30 L1204 96 L1216 60 L1440 60'
  return (
    <svg viewBox="0 0 1440 140" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full opacity-70">
      <defs>
        <linearGradient id="trace" x1="0" x2="1">
          <stop offset="0" stopColor="#c6f36d" stopOpacity="0" />
          <stop offset=".25" stopColor="#c6f36d" stopOpacity=".55" />
          <stop offset=".75" stopColor="#c6f36d" stopOpacity=".55" />
          <stop offset="1" stopColor="#c6f36d" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        d={d} fill="none" stroke="url(#trace)" strokeWidth="1.2"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
        transition={{ duration: 2.4, delay: 0.6, ease: 'easeInOut' }}
      />
      <motion.path
        d={d} fill="none" stroke="#c6f36d" strokeWidth="2.2" strokeLinecap="round"
        strokeDasharray="60 1600"
        initial={{ strokeDashoffset: 60, opacity: 0 }}
        animate={{ strokeDashoffset: -1600, opacity: [0, 1, 1, 0] }}
        transition={{ duration: 4.5, delay: 3, repeat: Infinity, repeatDelay: 1.2, ease: 'linear' }}
        style={{ filter: 'drop-shadow(0 0 6px #c6f36d)' }}
      />
    </svg>
  )
}

export default function Hero() {
  const { t } = useLang()
  const { profile } = useData()
  const mx = useMotionValue(50)
  const my = useMotionValue(40)
  const sx = useSpring(mx, { stiffness: 60, damping: 20 })
  const sy = useSpring(my, { stiffness: 60, damping: 20 })
  const spotlight = useMotionTemplate`radial-gradient(600px circle at ${sx}% ${sy}%, rgba(198,243,109,.10), transparent 60%)`
  const { scrollY } = useScroll()
  const yName = useTransform(scrollY, [0, 700], [0, 140])
  const fade = useTransform(scrollY, [0, 500], [1, 0])

  return (
    <section
      className="relative flex min-h-[100svh] flex-col overflow-hidden px-5 pb-10 pt-28 md:px-10"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        mx.set(((e.clientX - r.left) / r.width) * 100)
        my.set(((e.clientY - r.top) / r.height) * 100)
      }}
    >
      <div className="dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
      <motion.div className="pointer-events-none absolute inset-0" style={{ background: spotlight }} />
      <motion.div
        className="pointer-events-none absolute -right-[20vw] -top-[25vw] h-[60vw] w-[60vw] rounded-full opacity-40 blur-[120px]"
        style={{ background: 'conic-gradient(from 0deg, #c6f36d33, #4cc9c033, #ff6b9a22, #ffc14d22, #c6f36d33)' }}
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
      />

      <motion.div style={{ opacity: fade }} className="relative mx-auto flex w-full max-w-[1400px] flex-1 flex-col">
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 1 }}
          className="flex flex-wrap items-center justify-between gap-3 font-mono text-[12px] uppercase tracking-[.18em] text-muted"
        >
          <span>{t('Portafolio', 'Portfolio')} · 2026</span>
          <span className="flex items-center gap-2">
            <span className="relative flex h-2 w-2"><span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-70" /><span className="relative h-2 w-2 rounded-full bg-accent" /></span>
            {t('Disponible para trabajar · remoto o presencial', 'Open to work · remote or on-site')}
          </span>
        </motion.div>

        <motion.h1 style={{ y: yName }} className="mt-[7vh] text-[clamp(64px,14.5vw,232px)] font-semibold leading-[0.86] tracking-[-0.055em]">
          <MaskLines
            delay={0.25}
            stagger={0.12}
            lines={[
              'Diedereich',
              <span key="a" className="flex items-baseline gap-[0.18em]">
                <span className="font-serif font-normal italic tracking-[-0.03em]">Alemán</span>
                <motion.span
                  className="inline-block h-[0.14em] w-[0.14em] translate-y-[-0.05em] rounded-full bg-accent"
                  initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.3, type: 'spring', stiffness: 260, damping: 12 }}
                />
              </span>,
            ]}
          />
        </motion.h1>

        <div className="relative -mx-5 mt-6 h-[70px] md:-mx-10 md:h-[100px]"><TraceLine /></div>

        <div className="mt-auto grid gap-10 pt-6 md:grid-cols-[1.2fr_1fr] md:items-end">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.9, ease }}>
            <p className="text-[clamp(22px,2.6vw,36px)] leading-[1.15] tracking-[-0.02em]">
              {t('Desarrollador backend, web & IoT.', 'Backend, web & IoT developer.')} <br className="hidden sm:block" />
              {t('Construyo', 'I build')} <Rotator />
            </p>
            <p className="mt-5 max-w-[520px] text-[16px] leading-relaxed text-muted">{profile.intro}</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.15, duration: 0.9, ease }}
            className="flex flex-wrap items-center gap-3 md:justify-end"
          >
            <Magnetic>
              <Link to="proyectos" className="group inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3.5 text-[15px] font-medium text-ink transition-colors hover:bg-accent">
                {t('Ver proyectos', 'View projects')}
                <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              </Link>
            </Magnetic>
            <Magnetic>
              <Link to="contacto" className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-[15px] font-medium transition-colors hover:border-white/40">
                {t('Contáctame', 'Get in touch')}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </Magnetic>
          </motion.div>
        </div>
      </motion.div>

      <div className="relative mt-14 -mx-5 overflow-hidden border-y hairline py-4 md:-mx-10">
        <div className="animate-marquee flex w-max gap-10 whitespace-nowrap font-mono text-[13px] uppercase tracking-[.16em] text-dim">
          {[...languages, 'Laravel', 'Spring Boot', 'Supabase', 'React', 'Vue 3', 'React Native', 'Arduino', 'Docker',
            ...languages, 'Laravel', 'Spring Boot', 'Supabase', 'React', 'Vue 3', 'React Native', 'Arduino', 'Docker'].map((t, i) => (
            <span key={i} className="flex items-center gap-10">{t}<span className="text-accent/60">✦</span></span>
          ))}
        </div>
      </div>
    </section>
  )
}
