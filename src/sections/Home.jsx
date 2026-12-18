import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { ArrowUpRight, Award } from 'lucide-react'
import { useData, useLang } from '../i18n'
import { Link } from '../router'
import { Laptop, Phone } from '../components/devices'
import { Chip, Magnetic, MaskLines, Reveal, SectionLabel, ease } from '../components/ui'
import { VitalTraceDashboard, VitalTraceMobile } from '../screens/VitalTrace'
import { PioMobile, PioPortal } from '../screens/Pio'
import { MyPetMatchMobile, MyPetMatchWeb } from '../screens/MyPetMatch'
import { SolmaforoDashboard, SolmaforoDevice, useUvFeed } from '../screens/Solmaforo'

function SolMini({ active }) {
  const feed = useUvFeed(active, 1400)
  return (
    <>
      <div className="absolute left-[5%] top-[9%] w-[80%]"><Laptop lid={0}><SolmaforoDashboard feed={feed} /></Laptop></div>
      <div className="absolute bottom-[7%] right-[5%] w-[30%]"><SolmaforoDevice feed={feed} /></div>
    </>
  )
}

const minis = {
  vitaltrace: ({ active }) => (
    <>
      <div className="absolute left-[5%] top-[9%] w-[80%]"><Laptop lid={0}><VitalTraceDashboard active={active} /></Laptop></div>
      <div className="absolute bottom-[-18%] right-[5%] w-[22%]"><Phone><VitalTraceMobile active={active} /></Phone></div>
    </>
  ),
  pio: ({ active }) => (
    <>
      <div className="absolute left-[5%] top-[9%] w-[80%]"><Laptop lid={0}><PioPortal active={active} /></Laptop></div>
      <div className="absolute bottom-[-18%] right-[5%] w-[22%]"><Phone><PioMobile active={active} /></Phone></div>
    </>
  ),
  mypetmatch: ({ active }) => (
    <>
      <div className="absolute left-[5%] top-[9%] w-[80%]"><Laptop lid={0}><MyPetMatchWeb active={active} /></Laptop></div>
      <div className="absolute bottom-[-18%] right-[5%] w-[22%]"><Phone><MyPetMatchMobile active={active} /></Phone></div>
    </>
  ),
  solmaforo: SolMini,
}

function ProjectCard({ p, i }) {
  const ref = useRef(null)
  const active = useInView(ref, { once: true, amount: 0.4 })
  const Mini = minis[p.id]
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.9, delay: (i % 2) * 0.1, ease }}
    >
      <Link to={p.id} className="group block">
        <div
          className="relative aspect-[16/11] overflow-hidden rounded-[clamp(18px,2vw,28px)] border hairline bg-ink-2"
          style={{ backgroundImage: p.tint }}
        >
          <div className="absolute inset-0 transition-transform duration-[900ms] [transition-timing-function:cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]">
            <Mini active={active} />
          </div>
          <span className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-ink/70 opacity-0 backdrop-blur transition-all duration-500 group-hover:opacity-100">
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </div>
        <div className="mt-5 flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="text-[clamp(24px,2.4vw,32px)] font-semibold tracking-[-0.03em]">{p.name}</div>
            <div className="mt-1 max-w-[460px] text-[15px] text-muted">{p.tagline}</div>
          </div>
          <Chip className="gap-1.5"><Award className="h-3.5 w-3.5" style={{ color: p.accent }} />{p.award}</Chip>
        </div>
      </Link>
    </motion.div>
  )
}

export function FeaturedPreview() {
  const { t } = useLang()
  const { featured } = useData()
  return (
    <section className="px-5 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-8">
          <div>
            <SectionLabel>{t('Trabajo seleccionado', 'Selected work')}</SectionLabel>
            <h2 className="mt-6 text-[clamp(40px,5.6vw,84px)] font-semibold leading-[0.95] tracking-[-0.045em]">
              <MaskLines inView lines={t(
                ['Proyectos', <span key="d" className="font-serif font-normal italic">destacados</span>],
                ['Featured', <span key="d" className="font-serif font-normal italic">projects</span>],
              )} />
            </h2>
          </div>
          <Reveal>
            <Link to="proyectos" className="group inline-flex items-center gap-2 border-b border-white/25 pb-1 text-[16px] transition-colors hover:border-accent">
              {t('Ver todos los casos', 'See all case studies')}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>
        <div className="grid gap-x-6 gap-y-14 md:grid-cols-2">
          {featured.map((p, i) => <ProjectCard key={p.id} p={p} i={i} />)}
        </div>
      </div>
    </section>
  )
}

export function HireBand() {
  const { t } = useLang()
  const { profile } = useData()
  const city = profile.location.split(',')[0]
  return (
    <section className="px-5 pb-28 md:px-10 md:pb-36">
      <Reveal className="mx-auto max-w-[1400px]">
        <div className="relative overflow-hidden rounded-[clamp(20px,2.4vw,32px)] border hairline bg-ink-2 p-8 md:p-14">
          <motion.div
            className="pointer-events-none absolute -right-[10%] -top-[60%] h-[140%] w-[60%] rounded-full opacity-40 blur-[100px]"
            style={{ background: 'radial-gradient(circle, #c6f36d55, transparent 60%)' }}
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div className="relative grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-end">
            <div>
              <div className="flex items-center gap-2 font-mono text-[12px] uppercase tracking-[.18em] text-accent">
                <span className="relative flex h-2 w-2"><span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-70" /><span className="relative h-2 w-2 rounded-full bg-accent" /></span>
                {t('Abierto a oportunidades', 'Open to opportunities')}
              </div>
              <h3 className="mt-5 text-[clamp(32px,4vw,56px)] font-semibold leading-[1] tracking-[-0.04em]">
                {t('Busco mi próximo reto como ', 'Looking for my next challenge as a ')}
                <span className="font-serif font-normal italic">{t('desarrollador backend, web o IoT.', 'backend, web or IoT developer.')}</span>
              </h3>
              <p className="mt-5 max-w-[560px] text-[16px] leading-relaxed text-muted">
                {t(
                  `Disponible para trabajo remoto, con opción a presencial en ${city}. Mis horarios se ajustan al calendario de la universidad.`,
                  `Available for remote work, with on-site options in ${city}. My schedule adapts to my university calendar.`,
                )}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <Magnetic>
                <Link to="contacto" className="inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3.5 text-[15px] font-medium text-ink transition-colors hover:bg-accent">
                  {t('Contáctame', 'Get in touch')} <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Magnetic>
              <Magnetic>
                <Link to="experiencia" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-[15px] font-medium transition-colors hover:border-white/40">
                  {t('Ver experiencia', 'View experience')}
                </Link>
              </Magnetic>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
