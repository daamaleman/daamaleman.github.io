import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { useData, useLang } from '../i18n'
import { Counter, Reveal, SectionLabel } from '../components/ui'

const statement = {
  es: 'Me gusta el backend: los modelos de datos, la seguridad y las reglas que no fallan aunque la interfaz cambie. Lidero equipos, fundé una comunidad de desarrolladores y diseño cada producto para que se sienta simple.',
  en: 'I love the backend: data models, security, and rules that hold up no matter how the interface changes. I lead teams, I founded a developer community, and I design every product to feel simple.',
}

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.14, 1])
  return <motion.span style={{ opacity }} className="mr-[0.25em] inline-block">{children}</motion.span>
}

export default function About() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const { lang, t } = useLang()
  const { stats } = useData()
  const words = statement[lang].split(' ')
  return (
    <section id="sobre-mi" className="px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto grid max-w-[1400px] gap-12 md:grid-cols-[280px_1fr]">
        <SectionLabel>{t('Sobre mí', 'About me')}</SectionLabel>
        <div>
          <p ref={ref} className="text-[clamp(28px,3.6vw,54px)] font-medium leading-[1.12] tracking-[-0.03em]">
            {words.map((w, i) => (
              <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>
            ))}
          </p>
          <div className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border hairline bg-white/[0.08] md:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={i} delay={i * 0.08} className="bg-ink p-6 md:p-7">
                <div className="text-[clamp(44px,5vw,72px)] font-semibold leading-none tracking-[-0.05em]">
                  <Counter to={s.value} />
                  <span className="font-serif text-[0.6em] font-normal italic text-accent">{s.suffix}</span>
                </div>
                <div className="mt-3 max-w-[200px] text-[14px] leading-snug text-muted">{s.label}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
