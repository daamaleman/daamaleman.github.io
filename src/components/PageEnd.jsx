import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { ArrowRight, MapPin } from 'lucide-react'
import { Link, pages } from '../router'
import { profile } from '../data'
import { useLang } from '../i18n'
import { ease } from './ui'

/** Big "next page" link at the bottom of each page. `hint` is { es, en }. */
export function NextPage({ to, hint }) {
  const { lang, t } = useLang()
  const page = pages.find((p) => p.id === to)
  const label = page.label[lang]
  return (
    <section className="px-5 md:px-10">
      <div className="mx-auto max-w-[1400px] border-t hairline">
        <Link to={to} className="group block py-16 md:py-24">
          <div className="font-mono text-[12px] uppercase tracking-[.18em] text-dim">{t('Siguiente', 'Next')}{hint ? ` · ${hint[lang]}` : ''}</div>
          <div className="mt-4 flex items-center justify-between gap-6">
            <span className="relative overflow-hidden text-[clamp(48px,9vw,140px)] font-semibold leading-[0.95] tracking-[-0.055em]">
              <span className="block transition-transform duration-700 [transition-timing-function:cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-full">{label}</span>
              <span className="absolute inset-0 block translate-y-full font-serif font-normal italic text-accent transition-transform duration-700 [transition-timing-function:cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0">{label}</span>
            </span>
            <motion.span
              className="grid h-[clamp(56px,7vw,96px)] w-[clamp(56px,7vw,96px)] shrink-0 place-items-center rounded-full border border-white/15 transition-colors duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-ink"
              whileHover={{ rotate: -45 }}
              transition={{ duration: 0.5, ease }}
            >
              <ArrowRight className="h-1/3 w-1/3" />
            </motion.span>
          </div>
        </Link>
      </div>
    </section>
  )
}

function ManaguaTime() {
  const { lang } = useLang()
  const fmt = () => new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'es-NI', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Managua' }).format(new Date())
  const [time, setTime] = useState(fmt)
  useEffect(() => {
    setTime(fmt())
    const iv = setInterval(() => setTime(fmt()), 15000)
    return () => clearInterval(iv)
  }, [lang])
  return <span translate="no">{time}</span>
}

export function Footer() {
  const { lang } = useLang()
  return (
    <footer className="px-5 pb-10 md:px-10">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-5 border-t hairline pt-6 md:pr-20 md:flex-row md:items-center md:justify-between">
        <nav className="flex flex-wrap gap-x-5 gap-y-2 text-[14px] text-muted">
          {pages.map((p) => (
            <Link key={p.id} to={p.id} className="transition-colors hover:text-paper">{p.label[lang]}</Link>
          ))}
        </nav>
        <div className="flex flex-col gap-2 font-mono text-[12px] uppercase tracking-[.14em] text-dim md:flex-row md:gap-6">
          <span className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5" /> {profile.location} · <ManaguaTime /></span>
          <span>© 2026 {profile.name}</span>
        </div>
      </div>
    </footer>
  )
}
