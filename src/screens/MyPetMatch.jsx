import { motion } from 'motion/react'
import { StatusBar } from '../components/devices'
import { useLang } from '../i18n'
import logo from '../assets/mpm/logo.png'
import portada from '../assets/mpm/portada.jpg'
import gato from '../assets/mpm/gato.jpg'
import jack from '../assets/mpm/jack.jpg'
import perro from '../assets/mpm/perro.jpg'
import gatito from '../assets/mpm/gatito.jpg'
import labrador from '../assets/mpm/labrador.jpg'
import conejo from '../assets/mpm/conejo.jpg'

const green = '#05706C'
const orange = '#F57952'

export function MyPetMatchWeb({ active }) {
  const { t } = useLang()
  return (
    <div className="flex h-full w-full flex-col bg-[#FAEFEA] font-poppins text-[#23292C]">
      <nav className="flex items-center justify-between bg-white px-12 py-4 shadow-[0_1px_0_rgba(0,0,0,.05)]">
        <div className="flex items-center gap-2.5">
          <img src={logo} alt="" className="h-9 w-9" />
          <span className="text-[20px] font-bold" style={{ color: green }}>MyPetMatch</span>
        </div>
        <div className="flex gap-8 text-[15px] text-[#4a5358]">
          <span className="font-semibold" style={{ color: green }}>{t('Inicio', 'Home')}</span><span>{t('Mascotas', 'Pets')}</span><span>{t('Organizaciones', 'Organizations')}</span><span>{t('Nosotros', 'About us')}</span><span>{t('Contacto', 'Contact')}</span>
        </div>
        <span className="rounded-xl px-5 py-2.5 text-[14px] font-semibold text-white" style={{ background: green }}>{t('Iniciar sesión', 'Log in')}</span>
      </nav>

      <div className="grid flex-1 grid-cols-[1.05fr_1fr] items-center gap-10 px-14">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 10 }} animate={active ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.4 }}
            className="inline-block rounded-full bg-white px-4 py-1.5 text-[14px] font-semibold" style={{ color: green }}
          >
            🐾 {t('Encuentra tu compañero', 'Find your companion')}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 18 }} animate={active ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-5 text-[58px] font-bold leading-[1.08] tracking-[-0.02em]"
          >
            {t('Transforma una Vida, ', 'Change a Life, ')}<span style={{ color: orange }}>{t('Adopta', 'Adopt')}</span>{t(' una Mascota', ' a Pet')}
          </motion.h1>
          <p className="mt-5 max-w-[440px] text-[18px] leading-relaxed text-[#5b6468]">{t('Encuentra tu compañero peludo ideal hoy. Descubramos juntos tu mascota perfecta.', "Find your ideal furry friend today. Let's discover your perfect pet together.")}</p>
          <div className="mt-8 flex gap-3">
            <span className="rounded-xl px-6 py-3.5 text-[16px] font-semibold text-white shadow-[0_10px_24px_-10px_rgba(5,112,108,.7)]" style={{ background: green }}>{t('Empezar Búsqueda', 'Start Searching')} →</span>
            <span className="rounded-xl border-2 bg-white px-6 py-3 text-[16px] font-semibold" style={{ borderColor: green, color: green }}>{t('Conoce Más', 'Learn More')}</span>
          </div>
          <div className="mt-9 flex items-center gap-3">
            <div className="flex -space-x-3">
              {[gato, jack, perro, gatito].map((s, i) => (
                <img key={i} src={s} alt="" className="h-11 w-11 rounded-full border-[3px] border-[#FAEFEA] object-cover" />
              ))}
              <span className="grid h-11 w-11 place-items-center rounded-full border-[3px] border-[#FAEFEA] text-[13px] font-bold text-white" style={{ background: orange }}>+12</span>
            </div>
            <span className="text-[15px] font-semibold">{t('Confiado por 1,000+ adoptantes', 'Trusted by 1,000+ adopters')}</span>
          </div>
        </div>

        <div className="relative h-[520px]">
          <motion.div
            initial={{ opacity: 0, scale: 1.06 }} animate={active ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 0.3, duration: 1 }}
            className="absolute inset-0 overflow-hidden rounded-[36px]"
          >
            <img src={portada} alt="" className="h-full w-full object-cover" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={active ? { opacity: 1, y: 0 } : {}} transition={{ delay: 1.1 }}
            className="absolute -left-10 bottom-10 w-[300px] rounded-2xl bg-white p-4 shadow-[0_20px_40px_-15px_rgba(0,0,0,.25)]"
          >
            <div className="text-[13px] leading-snug text-[#4a5358]">{t('“Proceso rápido y claro. Hoy Luna es parte de la familia.”', '“A quick, clear process. Today Luna is part of the family.”')}</div>
            <div className="mt-2 text-[13px] font-semibold" style={{ color: green }}>— Carlos Méndez</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: -16 }} animate={active ? { opacity: 1, y: 0 } : {}} transition={{ delay: 1.3 }}
            className="absolute -right-4 top-8 flex items-center gap-2 rounded-2xl bg-white px-4 py-3 shadow-[0_20px_40px_-15px_rgba(0,0,0,.25)]"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full text-white" style={{ background: orange }}>♥</span>
            <div className="text-[13px]"><b>{t('Solicitud aprobada', 'Application approved')}</b><br /><span className="text-[#5b6468]">Rocky · {t('Refugio Esperanza', 'Esperanza Shelter')}</span></div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

const pets = [
  ['Luna', ['Gata · 2 años', 'Cat · 2 years'], gato],
  ['Toby', ['Perro · 4 meses', 'Dog · 4 months'], jack],
  ['Rocky', ['Perro · 3 años', 'Dog · 3 years'], perro],
  ['Canela', ['Gata · 3 meses', 'Cat · 3 months'], gatito],
  ['Milo', ['Perro · 1 año', 'Dog · 1 year'], labrador],
  ['Nube', ['Conejo · 6 meses', 'Rabbit · 6 months'], conejo],
]

export function MyPetMatchMobile({ active }) {
  const { t } = useLang()
  return (
    <div className="flex h-full w-full flex-col bg-[#FAEFEA] font-poppins text-[#23292C]">
      <div className="bg-white">
        <StatusBar />
        <div className="flex items-center justify-between px-5 pb-3">
          <div className="flex items-center gap-2">
            <img src={logo} alt="" className="h-8 w-8" />
            <span className="text-[18px] font-bold" style={{ color: green }}>MyPetMatch</span>
          </div>
          <div className="flex flex-col gap-1.5"><span className="h-0.5 w-6 rounded bg-[#23292C]" /><span className="h-0.5 w-6 rounded bg-[#23292C]" /><span className="h-0.5 w-4 rounded bg-[#23292C]" /></div>
        </div>
      </div>
      <div className="px-5 pt-5">
        <div className="text-[26px] font-bold leading-tight">{t('Mascotas disponibles', 'Available pets')}</div>
        <div className="mt-1 text-[14px] text-[#5b6468]">{t('24 esperan un hogar cerca de ti', '24 waiting for a home near you')}</div>
        <div className="mt-4 flex gap-2 text-[13px] font-semibold">
          {t(['Todas', 'Perros', 'Gatos', 'Otros'], ['All', 'Dogs', 'Cats', 'Others']).map((item, i) => (
            <span key={item} className="rounded-full px-4 py-1.5" style={i === 0 ? { background: green, color: '#fff' } : { background: '#fff' }}>{item}</span>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 px-5 pt-4">
        {pets.map(([n, d, src], i) => (
          <motion.div
            key={n}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={active ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ delay: 0.6 + i * 0.09, type: 'spring', stiffness: 160, damping: 18 }}
            className="overflow-hidden rounded-2xl bg-white shadow-[0_6px_16px_-10px_rgba(0,0,0,.25)]"
          >
            <div className="relative h-[118px]">
              <img src={src} alt="" className="h-full w-full object-cover" />
              <span className="absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-full bg-white/90 text-[13px]" style={{ color: orange }}>♥</span>
            </div>
            <div className="p-3">
              <div className="flex items-center justify-between">
                <span className="text-[15px] font-bold">{n}</span>
                <span className="rounded-full px-2 py-0.5 text-[10px] font-semibold" style={{ background: '#e1f2ef', color: green }}>{t('Disponible', 'Available')}</span>
              </div>
              <div className="text-[12px] text-[#5b6468]">{t(...d)}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
