import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { ArrowUpRight, Check, Copy, MapPin } from 'lucide-react'
import { useData, useLang } from '../i18n'
import { WhatsappIcon } from './NexCore'
import { scrollToEl } from '../router'
import { Chip, GithubIcon, LinkedinIcon, Magnetic, MaskLines, Reveal, SectionLabel, ease } from '../components/ui'

function SpotCard({ children, className = '' }) {
  return (
    <div
      className={`group relative overflow-hidden rounded-3xl border hairline bg-ink-2 ${className}`}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
        e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
      }}
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: 'radial-gradient(400px circle at var(--x) var(--y), rgba(198,243,109,.08), transparent 60%)' }} />
      <div className="relative">{children}</div>
    </div>
  )
}

export function OtherProjects() {
  const { t } = useLang()
  const { otherProjects, profile } = useData()
  return (
    <section className="px-5 pb-28 md:px-10 md:pb-40">
      <div className="mx-auto max-w-[1400px]">
        <Reveal className="mb-8 flex items-end justify-between border-b hairline pb-6">
          <h3 className="text-[clamp(26px,3vw,40px)] font-semibold tracking-[-0.03em]">{t('Otros proyectos', 'Other projects')}</h3>
          <span className="font-mono text-[12px] uppercase tracking-[.16em] text-dim">{t('Más en GitHub', 'More on GitHub')}</span>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-3">
          {otherProjects.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <SpotCard className="h-full p-7">
                <div className="font-mono text-[12px] uppercase tracking-[.16em] text-accent">{p.kind}</div>
                <div className="mt-6 text-[28px] font-semibold tracking-[-0.03em]">{p.name}</div>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{p.text}</p>
                <div className="mt-6 flex flex-wrap gap-2">{p.stack.map((s) => <Chip key={s}>{s}</Chip>)}</div>
              </SpotCard>
            </Reveal>
          ))}
          <Reveal delay={0.16}>
            <a href={profile.github} target="_blank" rel="noreferrer" className="block h-full">
              <SpotCard className="flex h-full min-h-[260px] flex-col p-7">
                <GithubIcon className="h-8 w-8" />
                <div className="mt-auto flex items-end justify-between">
                  <div>
                    <div className="text-[28px] font-semibold tracking-[-0.03em]">github.com/<br />daamaleman</div>
                    <p className="mt-2 text-[15px] text-muted">{t('Repositorios, APIs y experimentos.', 'Repositories, APIs and experiments.')}</p>
                  </div>
                  <ArrowUpRight className="h-7 w-7 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                </div>
              </SpotCard>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function Experience() {
  const { t } = useLang()
  const { experience, certifications, kinds } = useData()
  const [active, setActive] = useState(0)
  const listRef = useRef(null)
  const itemRefs = useRef([])
  const { scrollY } = useScroll()
  const { scrollYProgress: lineP } = useScroll({ target: listRef, offset: ['start 0.4', 'end 0.75'] })

  const measure = () => {
    const mid = window.innerHeight * 0.4
    let a = 0
    itemRefs.current.forEach((el, i) => { if (el && el.getBoundingClientRect().top < mid) a = i })
    const lastEl = itemRefs.current[experience.length - 1]
    if (lastEl && lastEl.getBoundingClientRect().bottom < window.innerHeight * 0.85) a = experience.length - 1
    setActive(a)
  }
  useMotionValueEvent(scrollY, 'change', measure)
  useEffect(() => { measure() }, [])
  const item = experience[active]
  const first = Number(experience[0].year)
  const last = Number(experience.at(-1).year)
  const pct = ((Number(item.year) - first) / (last - first || 1)) * 100

  const jump = (i) => scrollToEl(itemRefs.current[i], -window.innerHeight * 0.35)

  return (
    <section className="px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto grid max-w-[1400px] gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] md:gap-16">
        <div className="md:sticky md:top-24 md:self-start">
          <SectionLabel>{t('Trayectoria', 'Journey')}</SectionLabel>
          <h2 className="mt-6 text-[clamp(36px,4vw,60px)] font-semibold leading-[0.98] tracking-[-0.045em]">
            <MaskLines inView lines={t(
              ['Experiencia', <span key="l" className="font-serif font-normal italic">y liderazgo</span>],
              ['Experience', <span key="l" className="font-serif font-normal italic">& leadership</span>],
            )} />
          </h2>
          <Reveal delay={0.1} className="mt-5 max-w-[400px] text-[16px] leading-relaxed text-muted">
            {t(
              'De diseñar para redes a fundar una comunidad y una empresa de software. Así fue el camino, en orden.',
              'From designing for social media to founding a community and a software company. Here is the path, in order.',
            )}
          </Reveal>

          <div className="mt-10 hidden md:block">
            <div className="relative h-[clamp(84px,9vw,132px)] overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={item.year}
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  exit={{ y: '-100%', opacity: 0 }}
                  transition={{ duration: 0.6, ease }}
                  className="absolute inset-0 text-[clamp(84px,9vw,132px)] font-semibold leading-none tracking-[-0.06em]"
                >
                  {item.year}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="relative mt-6 h-[2px] w-full max-w-[420px] rounded-full bg-white/10">
              <motion.div className="absolute inset-y-0 left-0 rounded-full bg-accent" animate={{ width: `${pct}%` }} transition={{ duration: 0.8, ease }} />
              <div className="absolute -top-6 flex w-full justify-between font-mono text-[11px] text-dim">
                <span>{first}</span><span>{last}</span>
              </div>
            </div>

            <ol className="mt-8 max-w-[420px]">
              {experience.map((e, i) => (
                <li key={e.id}>
                  <button
                    onClick={() => jump(i)}
                    className="group flex w-full items-center gap-4 border-b hairline py-3 text-left"
                  >
                    <span className={`font-mono text-[12px] transition-colors ${i === active ? 'text-accent' : 'text-dim'}`}>{e.year}</span>
                    <span className={`flex-1 text-[15px] transition-colors ${i === active ? 'text-paper' : 'text-muted group-hover:text-paper'}`}>{e.short}</span>
                    <span className="rounded-full px-2 py-0.5 text-[11px]" style={{ color: kinds[e.kind].color, background: `${kinds[e.kind].color}14` }}>{kinds[e.kind].label}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="relative">
          <div ref={listRef} className="relative">
          <div className="absolute bottom-4 left-[7px] top-2 w-px bg-white/10" />
          <motion.div className="absolute bottom-4 left-[7px] top-2 w-px origin-top bg-accent" style={{ scaleY: lineP }} />
          {experience.map((e, i) => (
            <div
              key={e.id}
              ref={(el) => { itemRefs.current[i] = el }}
              className="relative pb-14 pl-10 last:pb-4"
            >
              <motion.span
                className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2"
                animate={{
                  borderColor: i <= active ? '#c6f36d' : 'rgba(255,255,255,.2)',
                  backgroundColor: i === active ? '#c6f36d' : '#0b0b0c',
                  scale: i === active ? 1.15 : 1,
                }}
                transition={{ duration: 0.4 }}
              />
              <Reveal>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-[13px] text-dim">{e.period}</span>
                  <span className="rounded-full px-2.5 py-0.5 text-[12px]" style={{ color: kinds[e.kind].color, background: `${kinds[e.kind].color}14` }}>{kinds[e.kind].label}</span>
                </div>
                <div className={`mt-3 text-[clamp(22px,2.2vw,30px)] font-semibold leading-tight tracking-[-0.025em] transition-colors duration-500 ${i === active ? 'text-paper' : 'text-paper/60'}`}>{e.title}</div>
                <div className="mt-1 text-[15px] text-accent/90">{e.org}</div>
                <p className="mt-3 max-w-[560px] text-[15px] leading-relaxed text-muted">{e.text}</p>
              </Reveal>
            </div>
          ))}
          </div>

          <Reveal className="mt-10 border-t hairline pt-10">
            <div className="mb-5 font-mono text-[12px] uppercase tracking-[.16em] text-dim">{t('Certificaciones', 'Certifications')}</div>
            <div className="grid gap-4 lg:grid-cols-2">
              {certifications.map((c) => (
                <div key={c.org} className="rounded-2xl border hairline p-5">
                  <div className="text-[16px] font-medium leading-snug">{c.title}</div>
                  <div className="mt-2 text-[14px] text-muted">{c.org} · {c.year}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function Skills() {
  const { t } = useLang()
  const { skills } = useData()
  return (
    <section id="habilidades" className="px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-14 grid gap-8 md:grid-cols-[280px_1fr] md:items-end">
          <SectionLabel>{t('Habilidades', 'Skills')}</SectionLabel>
          <h2 className="text-[clamp(36px,4.4vw,64px)] font-semibold leading-[0.98] tracking-[-0.045em]">
            <MaskLines inView lines={[t(
              <span key="h">Herramientas que <span className="font-serif font-normal italic">uso a diario</span></span>,
              <span key="h">Tools I <span className="font-serif font-normal italic">use every day</span></span>,
            )]} />
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((s, i) => (
            <Reveal key={i} delay={(i % 3) * 0.07}>
              <SpotCard className="h-full p-7">
                <div className="flex items-center justify-between">
                  <div className="text-[20px] font-semibold tracking-[-0.02em]">{s.area}</div>
                  <span className="font-mono text-[12px] text-dim">0{i + 1}</span>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {s.items.map((t, k) => (
                    <motion.span
                      key={t}
                      initial={{ opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + k * 0.04, duration: 0.4, ease }}
                    >
                      <Chip>{t}</Chip>
                    </motion.span>
                  ))}
                </div>
              </SpotCard>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-6 rounded-3xl border hairline p-7 text-[15px] leading-relaxed text-muted">
          {t(
            <><span className="text-paper">IA en el flujo de trabajo.</span> Uso Claude, Gemini y GitHub Copilot para acelerar el desarrollo, la depuración y la documentación. <span className="text-paper">Idiomas:</span> español nativo, inglés B2.</>,
            <><span className="text-paper">AI in my workflow.</span> I use Claude, Gemini and GitHub Copilot to speed up development, debugging and documentation. <span className="text-paper">Languages:</span> native Spanish, English B2.</>,
          )}
        </Reveal>
      </div>
    </section>
  )
}

export function Contact() {
  const { t } = useLang()
  const { profile, whatsapp } = useData()
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch { /* clipboard not available */ }
  }
  return (
    <section className="relative overflow-hidden px-5 pb-28 pt-36 md:px-10 md:pb-36 md:pt-44">
      <motion.div
        className="pointer-events-none absolute -bottom-[30vw] left-1/2 h-[60vw] w-[80vw] -translate-x-1/2 rounded-full opacity-30 blur-[120px]"
        style={{ background: 'radial-gradient(circle, #c6f36d55, transparent 60%)' }}
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="relative mx-auto max-w-[1400px]">
        <SectionLabel>{t('Contacto', 'Contact')}</SectionLabel>
        <h2 className="mt-8 text-[clamp(46px,13vw,210px)] font-semibold leading-[0.88] tracking-[-0.06em]">
          <MaskLines inView lines={t(
            ['¿Trabajamos', <span key="c" className="font-serif font-normal italic">juntos?</span>],
            ['Shall we work', <span key="c" className="font-serif font-normal italic">together?</span>],
          )} />
        </h2>

        <div className="mt-16 grid gap-10 md:grid-cols-[1.3fr_1fr] md:items-end">
          <Reveal>
            <a href={`mailto:${profile.email}`} className="group inline-flex items-center gap-3 text-[clamp(18px,2.4vw,32px)] tracking-[-0.02em]">
              <span className="border-b border-white/25 pb-1 transition-colors group-hover:border-accent">{profile.email}</span>
              <ArrowUpRight className="h-6 w-6 shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>
            <div className="mt-5 flex flex-wrap gap-3">
              <button onClick={copy} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-[14px] transition-colors hover:border-white/40">
                {copied ? <Check className="h-4 w-4 text-accent" /> : <Copy className="h-4 w-4" />}
                {copied ? t('Copiado', 'Copied') : t('Copiar correo', 'Copy email')}
              </button>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-wrap gap-3 md:justify-end">
            <Magnetic>
              <a href={whatsapp.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25d366] px-5 py-3 text-[15px] font-semibold text-[#06260f] transition-transform hover:scale-[1.03]">
                <WhatsappIcon className="h-4 w-4" /> {t('Contáctame', 'Get in touch')}
              </a>
            </Magnetic>
            <Magnetic>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-paper px-5 py-3 text-[15px] font-medium text-ink transition-colors hover:bg-accent">
                <LinkedinIcon className="h-4 w-4" /> LinkedIn
              </a>
            </Magnetic>
            <Magnetic>
              <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-[15px] font-medium transition-colors hover:border-white/40">
                <GithubIcon className="h-4 w-4" /> GitHub
              </a>
            </Magnetic>
          </Reveal>
        </div>

      </div>
    </section>
  )
}
