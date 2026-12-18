import { useRef } from 'react'
import { motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { ArrowUpRight, Award } from 'lucide-react'
import { useData, useLang } from '../i18n'
import { Laptop, Phone } from '../components/devices'
import { Chip, MaskLines, Reveal, SectionLabel, ease } from '../components/ui'
import { VitalTraceDashboard, VitalTraceMobile } from '../screens/VitalTrace'
import { PioMobile, PioPortal } from '../screens/Pio'
import { MyPetMatchMobile, MyPetMatchWeb } from '../screens/MyPetMatch'
import { SolmaforoDashboard, SolmaforoDevice, useUvFeed } from '../screens/Solmaforo'
import pioLove from '../assets/pio/pio-te-quiero.png'
import pioStar from '../assets/pio/pio-lo-lograste.png'
import pioSmall from '../assets/pio/pio.png'

function useStageMotion(ref) {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 22, mass: 0.4 })
  const lid = useTransform(p, [0, 0.9], reduce ? [0, 0] : [78, 0])
  const phoneY = useTransform(p, [0.15, 1], reduce ? [0, 0] : [220, 0])
  const phoneR = useTransform(p, [0.15, 1], reduce ? [0, 0] : [9, 0])
  const floatY = useTransform(p, [0, 1], reduce ? [0, 0] : [120, 0])
  const active = useInView(ref, { once: true, amount: 0.45 })
  return { lid, phoneY, phoneR, floatY, active }
}

function Stage({ project, children }) {
  return (
    <div
      className="relative overflow-hidden rounded-[clamp(18px,2.4vw,32px)] border hairline bg-ink-2"
      style={{ backgroundImage: project.tint }}
    >
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="relative aspect-[10/11] w-full sm:aspect-[16/11] lg:aspect-[16/9.4]">{children}</div>
    </div>
  )
}

const laptopBox = 'absolute left-[4%] top-[7%] w-[92%] sm:left-[5%] sm:w-[74%]'
const phoneBox = 'absolute bottom-[5%] right-[5%] w-[36%] sm:w-[21%]'

function VitalTraceStage({ project }) {
  const ref = useRef(null)
  const m = useStageMotion(ref)
  return (
    <div ref={ref}>
      <Stage project={project}>
        <div className={laptopBox}>
          <Laptop lid={m.lid} url="app.vitaltrace.lat/alertas">
            <VitalTraceDashboard active={m.active} />
          </Laptop>
        </div>
        <motion.div className={phoneBox} style={{ y: m.phoneY, rotate: m.phoneR }}>
          <Phone><VitalTraceMobile active={m.active} /></Phone>
        </motion.div>
      </Stage>
    </div>
  )
}

function PioStage({ project }) {
  const { t } = useLang()
  const ref = useRef(null)
  const m = useStageMotion(ref)
  return (
    <div ref={ref}>
      <Stage project={project}>
        <div className={laptopBox}>
          <Laptop lid={m.lid} url="pio-portal.netlify.app">
            <PioPortal active={m.active} />
          </Laptop>
        </div>
        <motion.div className={phoneBox} style={{ y: m.phoneY, rotate: m.phoneR }}>
          <Phone><PioMobile active={m.active} /></Phone>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: -12, scale: 0.92 }}
          animate={m.active ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ delay: 2.6, type: 'spring', stiffness: 180, damping: 16 }}
          className="absolute right-[3%] top-[17%] hidden w-[23%] items-center gap-[5%] rounded-[14px] bg-white/95 p-[1.2%] text-[#1f2a5c] shadow-2xl sm:flex"
        >
          <img src={pioSmall} alt="" className="w-[18%]" />
          <div className="font-nunito text-[clamp(8px,0.85vw,12px)] leading-tight">
            <b>Pío</b><br />{t('Tu profe te asignó «El semáforo de la calma»', 'Your teacher assigned you “The calm traffic light”')}
          </div>
        </motion.div>
        <motion.img
          src={pioLove} alt=""
          style={{ y: m.floatY }}
          animate={{ rotate: [-6, 6, -6] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-[6%] left-[3%] hidden w-[8%] drop-shadow-xl sm:block"
        />
        <motion.img
          src={pioStar} alt=""
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-[5%] top-[3%] hidden w-[7%] drop-shadow-xl sm:block"
        />
      </Stage>
    </div>
  )
}

function MyPetMatchStage({ project }) {
  const { t } = useLang()
  const ref = useRef(null)
  const m = useStageMotion(ref)
  return (
    <div ref={ref}>
      <Stage project={project}>
        <div className={laptopBox}>
          <Laptop lid={m.lid} url={t('mypetmatch · inicio', 'mypetmatch · home')}>
            <MyPetMatchWeb active={m.active} />
          </Laptop>
        </div>
        <motion.div className={phoneBox} style={{ y: m.phoneY, rotate: m.phoneR }}>
          <Phone><MyPetMatchMobile active={m.active} /></Phone>
        </motion.div>
      </Stage>
    </div>
  )
}

function SolmaforoStage({ project }) {
  const { t } = useLang()
  const ref = useRef(null)
  const m = useStageMotion(ref)
  const feed = useUvFeed(m.active)
  return (
    <div ref={ref}>
      <Stage project={project}>
        <motion.div
          className="pointer-events-none absolute right-[2%] top-[-12%] aspect-square w-[34%] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(255,193,77,.55), rgba(255,193,77,0) 65%)' }}
          animate={{ scale: [1, 1.08, 1], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div className={laptopBox}>
          <Laptop lid={m.lid} url="solmaforo.local:5000/dashboard">
            <SolmaforoDashboard feed={feed} />
          </Laptop>
        </div>
        <motion.div className="absolute bottom-[6%] right-[4%] w-[44%] sm:w-[26%]" style={{ y: m.phoneY, rotate: m.phoneR }}>
          <SolmaforoDevice feed={feed} />
          <div className="mt-2 text-center font-mono text-[10px] uppercase tracking-[.2em] text-white/40">{t('prototipo físico', 'physical prototype')}</div>
        </motion.div>
      </Stage>
    </div>
  )
}

const stages = { vitaltrace: VitalTraceStage, pio: PioStage, mypetmatch: MyPetMatchStage, solmaforo: SolmaforoStage }

function ProjectCase({ project }) {
  const { t } = useLang()
  const S = stages[project.id]
  return (
    <article id={project.id} className="scroll-mt-24">
      <div className="mb-8 grid gap-6 md:mb-10 md:grid-cols-[auto_1fr_auto] md:items-end md:gap-10">
        <Reveal className="font-mono text-[13px] text-muted">
          <span style={{ color: project.accent }}>●</span> {project.index} / 04
        </Reveal>
        <div>
          <h3 className="text-[clamp(40px,6.4vw,96px)] font-semibold leading-[0.95] tracking-[-0.045em]">
            <MaskLines inView lines={[project.name]} />
          </h3>
          <Reveal delay={0.1} className="mt-3 max-w-[560px] text-[18px] text-muted">{project.tagline}</Reveal>
        </div>
        <Reveal delay={0.15} className="flex flex-wrap gap-2 md:flex-col md:items-end">
          <Chip className="gap-1.5" ><Award className="h-3.5 w-3.5" style={{ color: project.accent }} />{project.award}</Chip>
          <Chip>{project.role}{project.year ? ` · ${project.year}` : ''}</Chip>
        </Reveal>
      </div>

      <S project={project} />

      <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-12">
        <Reveal>
          <div className="mb-3 font-mono text-[12px] uppercase tracking-[.16em] text-dim">{t('El proyecto', 'The project')}</div>
          <p className="text-[16px] leading-relaxed text-paper/85">{project.summary}</p>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="mb-3 font-mono text-[12px] uppercase tracking-[.16em] text-dim">{t('Lo que hice', 'What I did')}</div>
          <ul className="space-y-3">
            {project.bullets.map((b) => (
              <li key={b} className="flex gap-3 text-[15px] leading-relaxed text-paper/75">
                <span className="mt-[9px] h-1 w-3 shrink-0 rounded-full" style={{ background: project.accent }} />
                {b}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.16}>
          <div className="mb-3 font-mono text-[12px] uppercase tracking-[.16em] text-dim">Stack</div>
          <div className="flex flex-wrap gap-2">{project.stack.map((s) => <Chip key={s}>{s}</Chip>)}</div>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            {project.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1.5 border-b border-white/20 pb-0.5 text-[15px] transition-colors hover:border-white">
                {l.label}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </article>
  )
}

export default function Projects() {
  const { t } = useLang()
  const { featured } = useData()
  return (
    <section className="relative px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-20 grid gap-8 md:mb-28 md:grid-cols-[1fr_1.4fr] md:items-end">
          <div>
            <SectionLabel>{t('Proyectos destacados', 'Featured projects')}</SectionLabel>
            <h2 className="mt-6 text-[clamp(40px,6vw,88px)] font-semibold leading-[0.95] tracking-[-0.045em]">
              <MaskLines inView lines={t(
                ['De la base', <span key="b">de datos a <span className="font-serif font-normal italic">la pantalla.</span></span>],
                ['From the database', <span key="b">to <span className="font-serif font-normal italic">the screen.</span></span>],
              )} />
            </h2>
          </div>
          <Reveal className="max-w-[520px] text-[17px] leading-relaxed text-muted md:justify-self-end">
            {t(
              'Cuatro productos reales, construidos en equipo, en hackathons y en la universidad. En cada uno diseñé la arquitectura y escribí buena parte del código.',
              'Four real products, built with teams at hackathons and at university. On each one I designed the architecture and wrote a good share of the code.',
            )}
          </Reveal>
        </div>

        <div className="flex flex-col gap-36 md:gap-52">
          {featured.map((p) => (
            <motion.div key={p.id} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, ease }}>
              <ProjectCase project={p} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
