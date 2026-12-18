import { motion } from 'motion/react'
import { StatusBar } from '../components/devices'
import isotipo from '../assets/vt/isotipo.png'

const navy = '#012247'
const teal = '#0f8c88'

const alerts = [
  { name: 'María González', id: 'VT-2026-001', sev: 'Alta', sevC: '#d4473d', st: 'Nueva', stBg: '#e6effa', stC: '#2b5c9e', desc: 'Presión elevada', dBg: '#fce8e8', dC: '#b44b43' },
  { name: 'José Martínez', id: 'VT-2026-002', sev: 'Crítica', sevC: '#d4473d', st: 'Nueva', stBg: '#e6effa', stC: '#2b5c9e', desc: 'Glucosa crítica', dBg: '#fce8e8', dC: '#b44b43' },
  { name: 'Carmen Flores', id: 'VT-2026-003', sev: 'Moderada', sevC: '#d88a1d', st: 'Clasificada', stBg: '#fff2d7', stC: '#9a6512', desc: 'Saturación baja', dBg: '#fff0db', dC: '#a5671a' },
  { name: 'Pedro Ramírez', id: 'VT-2026-004', sev: 'Moderada', sevC: '#d88a1d', st: 'En progreso', stBg: '#e3f4ec', stC: '#2a7a52', desc: 'PA en revisión', dBg: '#fff0db', dC: '#a5671a' },
]

const trend = [118, 124, 121, 130, 128, 137, 133, 141, 145, 139, 143, 145]

export function VitalTraceDashboard({ active }) {
  const max = 150, min = 110
  const pts = trend.map((v, i) => [20 + i * (520 / (trend.length - 1)), 150 - ((v - min) / (max - min)) * 120])
  const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0] + ' ' + p[1]).join(' ')
  return (
    <div className="flex h-full w-full bg-[#f4f1eb] font-sans text-[#27343b]">
      <aside className="flex w-[230px] flex-col gap-1 px-4 py-6 text-white" style={{ background: navy }}>
        <div className="mb-6 flex items-center gap-2 px-2">
          <img src={isotipo} alt="" className="h-7 w-auto brightness-0 invert" />
          <span className="text-[19px] font-bold tracking-tight">VitalTrace</span>
        </div>
        {['Alertas', 'Pacientes', 'Citas', 'Mediciones', 'Tratamientos'].map((t, i) => (
          <div key={t} className={`rounded-lg px-3 py-2.5 text-[15px] ${i === 0 ? 'bg-white/14 font-semibold' : 'text-white/75'}`}>
            {t}
          </div>
        ))}
        <div className="mt-auto rounded-xl bg-white/8 p-3 text-[12px] text-white/70">
          <div className="font-semibold text-white">Dra. Elena Ruiz</div>
          Médico · Turno mañana
        </div>
      </aside>

      <main className="flex flex-1 flex-col gap-5 px-8 py-7">
        <header className="flex items-center justify-between">
          <div>
            <div className="text-[13px] font-semibold uppercase tracking-[.12em] text-[#52616b]">Panel clínico</div>
            <h1 className="text-[40px] font-extrabold leading-tight tracking-[-0.03em]" style={{ color: navy }}>Alertas</h1>
          </div>
          <div className="rounded-lg border border-[#d9d3c7] bg-white px-4 py-2 text-[14px] font-semibold" style={{ color: navy }}>Cerrar sesión</div>
        </header>

        <div className="grid grid-cols-3 gap-4">
          {[
            ['Pacientes activos', '128', '+6 esta semana'],
            ['Alertas abiertas', '4', '2 críticas'],
            ['Citas hoy', '17', '3 pendientes'],
          ].map(([k, v, s], i) => (
            <motion.div
              key={k}
              initial={{ opacity: 0, y: 14 }}
              animate={active ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.1, duration: 0.6 }}
              className="rounded-2xl bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,.05)]"
            >
              <div className="text-[13px] text-[#52616b]">{k}</div>
              <div className="text-[32px] font-extrabold tracking-tight" style={{ color: navy }}>{v}</div>
              <div className="text-[12px] font-semibold" style={{ color: teal }}>{s}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid flex-1 grid-cols-[1.55fr_1fr] gap-4">
          <div className="rounded-2xl bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,.05)]">
            <div className="mb-3 text-[14px] text-[#52616b]">
              4 alertas abiertas · <b style={{ color: navy }}>señales de seguimiento</b>
            </div>
            <div className="mb-3 flex gap-2 text-[12px] font-semibold">
              {['Todas', 'Nueva', 'Clasificada', 'Cerrada'].map((t, i) => (
                <span key={t} className={`rounded-md px-3 py-1 ${i === 0 ? 'bg-[#dff1ef] text-[#0b5f5b]' : 'bg-[#f3f0ec] text-[#52616b]'}`}>{t}</span>
              ))}
            </div>
            <div className="grid grid-cols-[1.3fr_.9fr_1fr_1.1fr] border-b border-[#eee9e0] pb-2 text-[11px] font-bold uppercase tracking-[.1em] text-[#52616b]">
              <span>Paciente</span><span>Severidad</span><span>Estado</span><span>Descripción</span>
            </div>
            {alerts.map((a, i) => (
              <motion.div
                key={a.id}
                initial={{ opacity: 0, x: -16 }}
                animate={active ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.55 + i * 0.12, duration: 0.5 }}
                className="grid grid-cols-[1.3fr_.9fr_1fr_1.1fr] items-center border-b border-[#f3efe8] py-3 text-[14px]"
              >
                <div>
                  <div className="font-semibold" style={{ color: navy }}>{a.name}</div>
                  <div className="text-[11px] text-[#7d8a92]">{a.id}</div>
                </div>
                <div className="flex items-center gap-2 font-semibold" style={{ color: a.sevC }}>
                  <span className="relative flex h-2 w-2">
                    {a.sev === 'Crítica' && <span className="absolute inset-0 animate-ping rounded-full" style={{ background: a.sevC }} />}
                    <span className="relative h-2 w-2 rounded-full" style={{ background: a.sevC }} />
                  </span>
                  {a.sev}
                </div>
                <span className="w-fit rounded-full px-3 py-1 text-[12px] font-semibold" style={{ background: a.stBg, color: a.stC }}>{a.st}</span>
                <span className="w-fit rounded-full px-3 py-1 text-[12px] font-semibold" style={{ background: a.dBg, color: a.dC }}>{a.desc}</span>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-col rounded-2xl p-5 text-white" style={{ background: navy }}>
            <div className="text-[12px] font-bold uppercase tracking-[.12em] text-white/60">Presión sistólica · María G.</div>
            <div className="mt-1 text-[34px] font-extrabold tracking-tight">145 <span className="text-[15px] font-medium text-white/60">mmHg</span></div>
            <svg viewBox="0 0 560 170" className="mt-auto w-full">
              <defs>
                <linearGradient id="vtfill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor="#4cc9c0" stopOpacity=".45" />
                  <stop offset="1" stopColor="#4cc9c0" stopOpacity="0" />
                </linearGradient>
              </defs>
              <line x1="0" x2="560" y1={150 - ((140 - min) / (max - min)) * 120} y2={150 - ((140 - min) / (max - min)) * 120} stroke="#f0c878" strokeDasharray="6 6" strokeOpacity=".7" />
              <motion.path
                d={d + ` L540 165 L20 165 Z`}
                fill="url(#vtfill)"
                initial={{ opacity: 0 }}
                animate={active ? { opacity: 1 } : {}}
                transition={{ delay: 1.2, duration: 0.8 }}
              />
              <motion.path
                d={d}
                fill="none"
                stroke="#4cc9c0"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={active ? { pathLength: 1 } : {}}
                transition={{ delay: 0.5, duration: 1.4, ease: 'easeInOut' }}
              />
              <motion.circle
                cx={pts.at(-1)[0]} cy={pts.at(-1)[1]} r="8" fill="#f0c878"
                initial={{ scale: 0 }} animate={active ? { scale: 1 } : {}} transition={{ delay: 1.9 }}
              />
            </svg>
            <div className="mt-2 text-[12px] text-white/60">Umbral de alerta: 140 mmHg</div>
          </div>
        </div>
      </main>
    </div>
  )
}

export function VitalTraceMobile({ active }) {
  const bars = [42, 55, 50, 64, 92]
  return (
    <div className="flex h-full w-full flex-col bg-[#f3f0ec] text-[#27343b]">
      <StatusBar />
      <div className="flex flex-1 flex-col gap-3.5 px-5 pt-3">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-[17px] text-[#52616b]">Buenos días</div>
            <div className="text-[34px] font-extrabold leading-tight tracking-[-0.035em]" style={{ color: navy }}>Ana Martínez</div>
          </div>
          <div className="grid h-[52px] w-[52px] place-items-center rounded-2xl text-[18px] font-bold text-white" style={{ background: `linear-gradient(135deg, ${teal}, ${navy})` }}>AM</div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={active ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="rounded-[22px] p-5 text-white"
          style={{ background: `linear-gradient(160deg, #0a3a66, ${navy})` }}
        >
          <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[.12em]">
            <span className="text-white/75">Estado de seguimiento</span>
            <span className="flex items-center gap-1.5 rounded-full bg-white/12 px-2.5 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4cc9c0]" /> En revisión
            </span>
          </div>
          <div className="mt-3 text-[25px] font-extrabold leading-[1.12] tracking-[-0.03em]">Tu última medición fue enviada para revisión.</div>
          <div className="mt-2 text-[13px] text-white/70">Un profesional podrá revisarla pronto.</div>
        </motion.div>

        <div className="rounded-2xl bg-[#e4f4f3] py-4 text-center text-[17px] font-bold" style={{ color: navy }}>＋ Registrar medición</div>

        <div className="flex items-center justify-between rounded-2xl border border-[#e6e0d6] bg-white/70 p-4">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[.12em] text-[#52616b]">Próxima cita</div>
            <div className="mt-1 text-[15px] font-bold leading-snug" style={{ color: navy }}>Dr. Carlos Ruiz<br />Control · 23 jul, 10:30 a. m.</div>
          </div>
          <span className="rounded-full bg-[#dff1ef] px-3 py-1.5 text-[12px] font-bold text-[#0b6b67]">Programada</span>
        </div>

        <div className="rounded-2xl border border-[#e6e0d6] bg-white/70 p-4">
          <div className="flex justify-between text-[11px] font-bold uppercase tracking-[.12em]">
            <span className="text-[#52616b]">Presión reciente</span>
            <span style={{ color: teal }}>Historial</span>
          </div>
          <div className="mt-1 text-[38px] font-extrabold tracking-[-0.04em]" style={{ color: navy }}>
            145/92 <span className="text-[13px] font-medium tracking-normal text-[#52616b]">mmHg · 14 jul</span>
          </div>
          <div className="mt-2 flex h-[70px] items-end gap-2.5">
            {bars.map((h, i) => (
              <motion.div
                key={i}
                className="flex-1 rounded-t-md"
                style={{ background: i === bars.length - 1 ? '#f0c878' : '#6fd1c9', originY: 1 }}
                initial={{ scaleY: 0 }}
                animate={active ? { scaleY: h / 100 } : {}}
                transition={{ delay: 0.9 + i * 0.08, type: 'spring', stiffness: 120, damping: 14 }}
              >
                <div className="h-[70px]" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <nav className="mt-auto grid grid-cols-4 border-t border-[#e6e0d6] bg-[#f7f4ef] pb-7 pt-3 text-center text-[11px] font-semibold text-[#52616b]">
        {['Inicio', 'Mediciones', 'Citas', 'Perfil'].map((t, i) => (
          <div key={t} className="flex flex-col items-center gap-1">
            <span className={`h-6 w-10 rounded-full ${i === 0 ? 'bg-[#dff1ef]' : ''}`}>
              <span className={`mx-auto mt-1.5 block h-3 w-3 rounded-[4px] border-2 ${i === 0 ? 'border-[#0b6b67]' : 'border-[#8a959c]'}`} />
            </span>
            <span style={{ color: i === 0 ? teal : undefined }}>{t}</span>
          </div>
        ))}
      </nav>
    </div>
  )
}
