import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'motion/react'
import { ArrowUpRight, Check, Cpu, Database, Globe, Monitor, Smartphone } from 'lucide-react'
import { useData, useLang } from '../i18n'
import { Chip, Magnetic, MaskLines, Reveal, SectionLabel, ease } from '../components/ui'
import { Phone } from '../components/devices'
import { NexCoreInstagram } from '../screens/NexCoreIG'

const cyan = '#00d4ff'
const icons = { phone: Smartphone, web: Globe, desktop: Monitor, chip: Cpu, db: Database }

/** The NexCore mark, drawn in SVG so it stays sharp, with a build-in animation. */
export function NexCoreMark({ className = '', animate = true }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const on = animate ? inView : true
  return (
    <svg ref={ref} viewBox="0 0 120 120" className={className} aria-label="NexCore">
      <defs>
        <linearGradient id="nx-border" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#22c3d6" />
          <stop offset="1" stopColor="#6359d8" />
        </linearGradient>
        <linearGradient id="nx-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0e2230" />
          <stop offset="1" stopColor="#0a0f18" />
        </linearGradient>
        <linearGradient id="nx-letter" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#d6f2ff" />
        </linearGradient>
        <filter id="nx-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <rect x="6" y="6" width="108" height="108" rx="28" fill="url(#nx-fill)" />
      <motion.rect
        x="6" y="6" width="108" height="108" rx="28" fill="none" stroke="url(#nx-border)" strokeWidth="3"
        initial={{ pathLength: 0 }} animate={on ? { pathLength: 1 } : {}} transition={{ duration: 1.4, ease: 'easeInOut' }}
      />
      <g filter="url(#nx-glow)">
        <motion.rect
          x="31" y="34" width="9" height="54" rx="2" fill="url(#nx-letter)"
          style={{ originY: 1 }} initial={{ scaleY: 0 }} animate={on ? { scaleY: 1 } : {}} transition={{ delay: 0.5, duration: 0.6, ease }}
        />
        <motion.polygon
          points="45,34 56,34 83,86 83,88 72,88" fill="url(#nx-letter)"
          initial={{ opacity: 0, x: -8, y: -8 }} animate={on ? { opacity: 1, x: 0, y: 0 } : {}} transition={{ delay: 0.75, duration: 0.6, ease }}
        />
        <motion.rect
          x="73" y="34" width="10" height="54" rx="2" fill="url(#nx-letter)"
          style={{ originY: 0 }} initial={{ scaleY: 0 }} animate={on ? { scaleY: 1 } : {}} transition={{ delay: 1, duration: 0.6, ease }}
        />
      </g>
      <motion.circle
        cx="93" cy="27" r="6" fill={cyan} filter="url(#nx-glow)"
        initial={{ scale: 0 }}
        animate={on ? { scale: [0, 1.3, 1, 1.15, 1] } : {}}
        transition={{ delay: 1.4, duration: 2.4, times: [0, 0.15, 0.3, 0.65, 1], repeat: Infinity, repeatDelay: 1 }}
      />
    </svg>
  )
}

function ServiceCard({ s, i }) {
  const Icon = icons[s.icon]
  return (
    <motion.div
      variants={{ hide: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, delay: i * 0.09, ease } } }}
      initial="hide"
      whileInView="show"
      viewport={{ once: true, margin: '-8% 0px' }}
      whileHover={{ y: -6 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/8 bg-ink-2 p-6"
      style={{ backgroundImage: `radial-gradient(120% 70% at 0% 0%, ${s.color}14, transparent 60%)` }}
    >
      <motion.span
        className="absolute inset-x-0 top-0 h-[3px] origin-left"
        style={{ background: s.color }}
        variants={{ hide: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.9, delay: 0.3 + i * 0.09, ease } } }}
      />
      <span
        className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-40"
        style={{ background: s.color }}
      />
      <span className="relative grid h-12 w-12 place-items-center rounded-2xl border" style={{ borderColor: `${s.color}55`, background: `${s.color}12`, color: s.color }}>
        <Icon className="h-5 w-5" strokeWidth={1.8} />
      </span>
      <div className="relative mt-5 text-[20px] font-semibold leading-tight tracking-[-0.02em]">{s.title}</div>
      <div className="relative text-[14px]" style={{ color: s.color }}>{s.sub}</div>
      <p className="relative mt-3 text-[14px] leading-relaxed text-muted">{s.text}</p>
      <ul className="relative mt-4 space-y-1.5">
        {s.bullets.map((b) => (
          <li key={b} className="flex items-start gap-2 text-[14px] text-paper/80">
            <Check className="mt-[3px] h-3.5 w-3.5 shrink-0" style={{ color: s.color }} />
            {b}
          </li>
        ))}
      </ul>
      <div className="relative mt-auto flex flex-wrap gap-1.5 pt-5">
        {s.stack.map((t) => <Chip key={t} className="!px-2.5 !py-0.5 !text-[12px]">{t}</Chip>)}
      </div>
    </motion.div>
  )
}

export default function NexCore() {
  const { t } = useLang()
  const { nexcore, whatsapp } = useData()
  const photoRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: photoRef, offset: ['start end', 'end start'] })
  const photoY = useTransform(scrollYProgress, [0, 1], [90, -60])
  const photoR = useTransform(scrollYProgress, [0, 0.5, 1], [8, 0, -3])
  const tileY = useTransform(scrollYProgress, [0, 1], [140, -120])
  const phoneOn = useInView(photoRef, { once: true, amount: 0.4 })

  return (
    <section className="relative overflow-hidden px-5 py-28 md:px-10 md:py-40">
      <div className="pointer-events-none absolute inset-0" style={{ background: `radial-gradient(60% 50% at 20% 30%, ${cyan}10, transparent 70%), radial-gradient(50% 50% at 90% 70%, #6359d814, transparent 70%)` }} />
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_30%_30%,black,transparent_70%)]" />

      <div className="relative mx-auto max-w-[1400px]">
        <div className="grid items-center gap-14 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <SectionLabel>{t('Mi empresa', 'My company')}</SectionLabel>

            <Reveal className="mt-10 flex items-center gap-4">
              <NexCoreMark className="h-[72px] w-[72px] md:h-[88px] md:w-[88px]" />
              <div>
                <div className="text-[clamp(34px,4vw,52px)] font-bold leading-none tracking-[-0.04em]">
                  Nex<span style={{ color: cyan, textShadow: `0 0 24px ${cyan}66` }}>Core</span>
                </div>
                <div className="mt-2 font-mono text-[11px] uppercase tracking-[.42em] text-dim">{nexcore.tagline}</div>
              </div>
            </Reveal>

            <h2 className="mt-10 text-[clamp(40px,5.6vw,84px)] font-semibold leading-[0.95] tracking-[-0.045em]">
              <MaskLines
                inView
                lines={t(
                  ['Transformando', <span key="i" style={{ color: cyan }}>ideas en código.</span>],
                  ['Turning ideas', <span key="i" style={{ color: cyan }}>into code.</span>],
                )}
              />
            </h2>
            <Reveal delay={0.1} className="mt-6 max-w-[560px] text-[17px] leading-relaxed text-muted">
              {t(
                'Con NexCore trabajo como desarrollador freelance para pequeñas empresas. Hago software a la medida, desde la primera reunión hasta la entrega, con el mismo rigor de mis proyectos más grandes.',
                'Through NexCore I work as a freelance developer for small businesses. I build custom software, from the first meeting to delivery, with the same rigor as my biggest projects.',
              )}
            </Reveal>
            <Reveal delay={0.15} className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-paper/75">
              {t(
                ['Todo hecho a la medida', 'Sin costos ocultos', 'Entrega con garantía'],
                ['Fully custom-built', 'No hidden costs', 'Guaranteed delivery'],
              ).map((item) => (
                <span key={item} className="flex items-center gap-2"><Check className="h-4 w-4" style={{ color: cyan }} />{item}</span>
              ))}
            </Reveal>
            <Reveal delay={0.2} className="mt-9 flex flex-wrap gap-3">
              <Magnetic>
                <a href={whatsapp.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25d366] px-6 py-3.5 text-[15px] font-semibold text-[#06260f] transition-transform hover:scale-[1.03]">
                  <WhatsappIcon className="h-[18px] w-[18px]" /> {t('Cotizar por WhatsApp', 'Get a quote on WhatsApp')}
                </a>
              </Magnetic>
              <Magnetic>
                <a href={nexcore.instagram} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-[15px] font-medium transition-colors hover:border-white/40">
                  @nexcore.dev
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </Magnetic>
            </Reveal>
          </div>

          <div ref={photoRef} className="relative mx-auto w-[78%] max-w-[340px] py-6 sm:w-full">
            <motion.div
              className="absolute inset-[4%] rounded-full blur-[80px]"
              style={{ background: `conic-gradient(from 90deg, ${cyan}66, #6359d866, ${cyan}66)` }}
              animate={{ rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div style={{ y: photoY, rotate: photoR }} className="relative">
              <Phone><NexCoreInstagram active={phoneOn} /></Phone>
            </motion.div>
            <motion.div
              style={{ y: tileY }}
              className="absolute -left-[22%] top-[58%] hidden w-[30%] rounded-[22%] shadow-[0_30px_50px_-20px_rgba(0,0,0,.9)] sm:block"
            >
              <motion.div animate={{ rotate: [-8, -3, -8] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
                <NexCoreMark className="h-auto w-full" />
              </motion.div>
            </motion.div>
          </div>
        </div>

        <Reveal className="mb-8 mt-24 flex items-end justify-between gap-6 border-b hairline pb-6">
          <h3 className="text-[clamp(26px,3vw,40px)] font-semibold tracking-[-0.03em]">{t('Lo que construyo para tu empresa', 'What I build for your business')}</h3>
          <span className="hidden font-mono text-[12px] uppercase tracking-[.16em] text-dim md:block">{nexcore.services.length} {t('servicios', 'services')}</span>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {nexcore.services.map((s, i) => <ServiceCard key={s.id} s={s} i={i} />)}
        </div>
      </div>
    </section>
  )
}

export const WhatsappIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.03c0-5.2 4.23-9.43 9.44-9.43 2.52 0 4.89.98 6.67 2.77a9.37 9.37 0 0 1 2.76 6.67c0 5.2-4.23 9.44-9.44 9.44m8.03-17.47A11.3 11.3 0 0 0 12.05.7C5.8.7.7 5.79.7 12.05c0 2 .52 3.95 1.52 5.67L.6 23.6l6.02-1.58a11.3 11.3 0 0 0 5.42 1.38h.01c6.26 0 11.35-5.09 11.35-11.35 0-3.03-1.18-5.88-3.32-8.02"/></svg>
)
