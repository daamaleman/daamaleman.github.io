import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { StatusBar } from '../components/devices'
import { useLang } from '../i18n'
import pio from '../assets/pio/pio-hola.png'
import pioLogo from '../assets/pio/logo-pio.png'

const indigo = '#3442a3'
const pink = '#d6336c'

const feelings = [
  [['Alegría', 'Joy'], 34, '#f7c21b'],
  [['Calma', 'Calm'], 22, '#a8d672'],
  [['Cariño', 'Affection'], 14, '#ff9ab5'],
  [['Tristeza', 'Sadness'], 12, '#8dd0ef'],
  [['Miedo', 'Fear'], 9, '#c3a0e0'],
  [['Enojo', 'Anger'], 9, '#ff7a6b'],
]

export function PioPortal({ active }) {
  const { lang, t } = useLang()
  const R = 46, C = 2 * Math.PI * R
  return (
    <div className="flex h-full w-full bg-[#f4f5fc] font-nunito text-[#1f2a5c]">
      <aside className="flex w-[220px] flex-col gap-1 px-4 py-6 text-white" style={{ background: indigo }}>
        <div className="mb-6 w-fit rounded-xl bg-white px-3 py-1.5">
          <img src={pioLogo} alt="" className="h-8 w-auto" />
        </div>
        {t(['Inicio', 'Lecciones', 'Grupos', 'Familias', 'Alertas', 'Reportes'], ['Home', 'Lessons', 'Groups', 'Families', 'Alerts', 'Reports']).map((item, i) => (
          <div key={item} className={`rounded-xl px-3 py-2.5 text-[16px] font-bold ${i === 0 ? 'bg-white/16' : 'text-white/75'}`}>{item}</div>
        ))}
        <div className="mt-auto flex gap-1 rounded-xl bg-white/10 p-1 text-[12px] font-extrabold">
          {['ES', 'EN', 'MIS'].map((l, i) => (
            <span key={l} className={`flex-1 rounded-lg py-1 text-center ${i === (lang === 'en' ? 1 : 0) ? 'bg-white text-[#3442a3]' : 'text-white/70'}`}>{l}</span>
          ))}
        </div>
      </aside>

      <main className="flex flex-1 flex-col gap-4 px-8 py-7">
        <header className="flex items-center justify-between">
          <div>
            <div className="text-[14px] text-[#5b6597]">{t('Escuela Rubén Darío', 'Rubén Darío School')}</div>
            <h1 className="font-baloo text-[38px] font-extrabold leading-tight">{t('¡Buenos días, Prof. Ana!', 'Good morning, Ms. Ana!')}</h1>
          </div>
          <span className="rounded-full border-2 border-[#d9dcf0] bg-white px-4 py-1.5 text-[15px] font-extrabold">{t('3.° grado B', 'Grade 3 B')}</span>
        </header>

        <div className="grid grid-cols-[1.4fr_1fr_1fr_1fr] gap-4">
          <div className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-[0_1px_2px_rgba(31,42,92,.06)]">
            <svg width="110" height="110" viewBox="0 0 110 110" className="-rotate-90">
              <circle cx="55" cy="55" r={R} fill="none" stroke="#e7e9f7" strokeWidth="12" />
              <motion.circle
                cx="55" cy="55" r={R} fill="none" stroke={indigo} strokeWidth="12" strokeLinecap="round"
                strokeDasharray={C}
                initial={{ strokeDashoffset: C }}
                animate={active ? { strokeDashoffset: C * (1 - 28 / 32) } : {}}
                transition={{ delay: 0.5, duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
            <div>
              <div className="font-baloo text-[46px] font-extrabold leading-none">28</div>
              <div className="text-[14px] text-[#5b6597]">{t('de 32 ya empezaron', 'of 32 have started')}</div>
            </div>
          </div>
          {[
            ['19', t('Logrado', 'Achieved'), '#dff5e1', '#2f8a3c'],
            ['9', t('En proceso', 'In progress'), '#fff1c7', '#9a6b00'],
            ['4', t('Necesita apoyo', 'Needs support'), '#ffe0ea', '#c42a5f'],
          ].map(([n, l, bg, c], i) => (
            <motion.div
              key={l}
              initial={{ opacity: 0, y: 14 }}
              animate={active ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 + i * 0.1 }}
              className="rounded-2xl bg-white p-4 shadow-[0_1px_2px_rgba(31,42,92,.06)]"
            >
              <div className="font-baloo text-[44px] font-extrabold leading-none">{n}</div>
              <span className="mt-3 inline-block rounded-full px-3 py-1 text-[13px] font-extrabold" style={{ background: bg, color: c }}>{l}</span>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-[1.5fr_1fr] gap-4">
          <div className="rounded-2xl bg-white p-5 shadow-[0_1px_2px_rgba(31,42,92,.06)]">
            <div className="text-[16px] font-extrabold">{t('Cómo se sintió el grupo', 'How the class felt')} <span className="text-[13px] font-normal text-[#5b6597]">{t('esta semana · sin nombres', 'this week · anonymous')}</span></div>
            <div className="mt-4 flex h-5 overflow-hidden rounded-full bg-[#eef0fa]">
              {feelings.map(([n, v, c], i) => (
                <motion.div
                  key={n[0]}
                  style={{ background: c }}
                  initial={{ width: 0 }}
                  animate={active ? { width: `${v}%` } : {}}
                  transition={{ delay: 0.8 + i * 0.12, duration: 0.6, ease: 'easeOut' }}
                />
              ))}
            </div>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[13px]">
              {feelings.map(([n, , c]) => (
                <span key={n[0]} className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: c }} />{t(...n)}</span>
              ))}
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={active ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 1.6, type: 'spring', stiffness: 200, damping: 16 }}
            className="flex gap-3 rounded-2xl border border-[#f6dc8a] bg-[#fff8de] p-5"
          >
            <span className="mt-1.5 h-3 w-3 shrink-0 rounded-full bg-[#f2b705]" />
            <div>
              <div className="text-[15px] font-extrabold">{t('1 estudiante podría necesitar apoyo', '1 student may need support')}</div>
              <div className="mt-1 text-[13px] leading-snug text-[#7a5d00]">{t('Marcó emociones difíciles 3 días esta semana. Considerá una conversación.', 'They reported difficult emotions on 3 days this week. Consider having a conversation.')}</div>
            </div>
          </motion.div>
        </div>

        <div className="flex-1 rounded-2xl bg-white p-5 shadow-[0_1px_2px_rgba(31,42,92,.06)]">
          <div className="mb-3 text-[16px] font-extrabold">{t('Tareas activas', 'Active assignments')}</div>
          {t([
            ['Semana 2 · El semáforo de la calma', 62, 'vence el viernes'],
            ['Semana 1 · Las gotas de las emociones', 88, 'terminada'],
            ['Semana 3 · Respiro como Pío', 12, 'empieza el lunes'],
          ], [
            ['Week 2 · The calm traffic light', 62, 'due Friday'],
            ['Week 1 · Drops of emotion', 88, 'completed'],
            ['Week 3 · I breathe like Pío', 12, 'starts Monday'],
          ]).map(([task, v, s], i) => (
            <div key={i} className="grid grid-cols-[1fr_220px_120px] items-center gap-4 py-3 text-[15px] font-bold">
              <span>{task}</span>
              <span className="h-2.5 overflow-hidden rounded-full bg-[#e7e9f7]">
                <motion.span
                  className="block h-full rounded-full" style={{ background: indigo }}
                  initial={{ width: 0 }}
                  animate={active ? { width: `${v}%` } : {}}
                  transition={{ delay: 1 + i * 0.2, duration: 1 }}
                />
              </span>
              <span className="text-right text-[12px] font-normal text-[#5b6597]">{s}</span>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}

function useTyping(text, active, start = 900, speed = 140) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!active) return
    let i = 0
    let iv
    const t = setTimeout(() => {
      iv = setInterval(() => {
        i += 1
        setN(i)
        if (i >= text.length) clearInterval(iv)
      }, speed)
    }, start)
    return () => { clearTimeout(t); clearInterval(iv) }
  }, [active, text, start, speed])
  return text.slice(0, n)
}

export function PioMobile({ active }) {
  const { t } = useLang()
  const code = useTyping('3B · AN · 74', active)
  return (
    <div className="flex h-full w-full flex-col items-center bg-[#fde4ec] font-nunito text-[#1f2a5c]">
      <StatusBar />
      <div className="mt-3 font-baloo text-[40px] font-extrabold leading-none text-[#1f2a5c]">pí<span style={{ color: pink }}>o</span></div>
      <motion.div
        className="mt-4 grid h-[200px] w-[200px] place-items-center rounded-full bg-white"
        animate={active ? { y: [0, -8, 0] } : {}}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        <motion.img
          src={pio} alt={t('Pío saludando', 'Pío waving')} className="w-[140px]"
          animate={active ? { rotate: [0, -6, 6, -4, 0] } : {}}
          transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 2 }}
        />
      </motion.div>
      <div className="mt-5 font-baloo text-[30px] font-extrabold">{t('¡Hola! Soy Pío', "Hi! I'm Pío")}</div>
      <div className="mt-1 px-10 text-center text-[15px] text-[#5b6597]">{t('Te acompaño a conocer y cuidar lo que sentís.', "I'll help you understand and care for your feelings.")}</div>
      <div className="mt-6 w-full px-6">
        <div className="mb-1.5 text-[13px] font-extrabold" style={{ color: pink }}>{t('Código de tu clase', 'Your class code')}</div>
        <div className="flex h-[56px] items-center justify-center rounded-2xl border-2 bg-white font-mono text-[20px] font-bold tracking-[.12em]" style={{ borderColor: pink }}>
          {code}<span className="caret ml-0.5 inline-block h-6 w-[2px]" style={{ background: pink }} />
        </div>
        <div className="mt-4 rounded-2xl py-4 text-center text-[18px] font-extrabold text-white shadow-[0_4px_0_#a8204f]" style={{ background: pink }}>{t('Entrar', 'Enter')}</div>
        <div className="mt-3 rounded-2xl bg-white py-4 text-center text-[16px] font-extrabold shadow-[0_3px_0_#f2c1d1]">{t('Soy docente', "I'm a teacher")}</div>
      </div>
      <div className="mt-auto pb-8 text-[13px] text-[#8a8fb5]">Español · English · Miskitu</div>
    </div>
  )
}
