import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { useLang } from '../i18n'

// name y advice van como [es, en].
export const LEVELS = [
  { key: 'LOW', name: ['Bajo', 'Low'], max: 2.99, color: '#22c55e', advice: ['Exposición segura', 'Safe exposure'] },
  { key: 'MODERATE', name: ['Moderado', 'Moderate'], max: 5.99, color: '#facc15', advice: ['Usar protector solar', 'Wear sunscreen'] },
  { key: 'HIGH', name: ['Alto', 'High'], max: 7.99, color: '#fb923c', advice: ['Buscar sombra en horas pico', 'Seek shade at peak hours'] },
  { key: 'VERY HIGH', name: ['Muy alto', 'Very high'], max: 10.99, color: '#ef4444', advice: ['Evitar exposición prolongada', 'Avoid prolonged exposure'] },
  { key: 'EXTREME', name: ['Extremo', 'Extreme'], max: 99, color: '#a855f7', advice: ['Evitar exposición al sol', 'Avoid sun exposure'] },
]
export const levelOf = (uv) => LEVELS.findIndex((l) => uv <= l.max)

// A simulated day: sunrise → noon peak → sunset, with a little sensor noise.
const DAY = Array.from({ length: 40 }, (_, k) => {
  const base = Math.max(0, Math.sin((k / 39) * Math.PI)) * 11.2 + 0.4
  const noise = Math.sin(k * 2.7) * 0.45 + Math.cos(k * 1.3) * 0.3
  return Math.max(0.3, +(base + noise).toFixed(2))
})

/** Simulated live readings, shared by the dashboard and the device. */
export function useUvFeed(active, tick = 1100) {
  const [i, setI] = useState(14)
  useEffect(() => {
    if (!active) return
    const iv = setInterval(() => setI((x) => (x + 1) % DAY.length), tick)
    return () => clearInterval(iv)
  }, [active, tick])
  const uv = DAY[i]
  const history = useMemo(() => Array.from({ length: 24 }, (_, k) => DAY[(i - 23 + k + DAY.length * 2) % DAY.length]), [i])
  return { uv, history, level: levelOf(uv), i }
}

function Gauge({ uv, color, size = 300, stroke = 22 }) {
  const r = (size - stroke) / 2
  const len = Math.PI * r
  const frac = Math.min(uv / 15, 1)
  return (
    <svg width={size} height={size / 2 + stroke} viewBox={`0 0 ${size} ${size / 2 + stroke}`}>
      <path d={`M ${stroke / 2} ${size / 2} A ${r} ${r} 0 0 1 ${size - stroke / 2} ${size / 2}`} fill="none" stroke="#1e2540" strokeWidth={stroke} strokeLinecap="round" />
      <motion.path
        d={`M ${stroke / 2} ${size / 2} A ${r} ${r} 0 0 1 ${size - stroke / 2} ${size / 2}`}
        fill="none" strokeWidth={stroke} strokeLinecap="round"
        strokeDasharray={len}
        animate={{ strokeDashoffset: len * (1 - frac), stroke: color }}
        transition={{ type: 'spring', stiffness: 60, damping: 16 }}
      />
    </svg>
  )
}

export function SolmaforoDashboard({ feed }) {
  const { t } = useLang()
  const { uv, history, level } = feed
  const L = LEVELS[level]
  const W = 620, H = 210
  const pts = history.map((v, k) => [k * (W / (history.length - 1)), H - (v / 13) * H])
  const d = pts.map((p, k) => (k ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ')
  return (
    <div className="flex h-full w-full flex-col gap-5 bg-[#0a0f1f] px-9 py-7 font-sans text-[#e8ecf7]">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <svg width="34" height="34" viewBox="0 0 40 40"><circle cx="20" cy="20" r="8" fill="#ffc14d" />{Array.from({ length: 8 }).map((_, k) => <line key={k} x1="20" y1="3" x2="20" y2="8" stroke="#ffc14d" strokeWidth="2.5" strokeLinecap="round" transform={`rotate(${k * 45} 20 20)`} />)}</svg>
          <span className="text-[22px] font-bold">Solmáforo <span className="text-[#ffc14d]">UAM</span></span>
          <span className="ml-3 text-[14px] text-[#8b93b0]">{t('Dashboard en vivo', 'Live dashboard')}</span>
        </div>
        <span className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 font-mono text-[12px] text-[#8b93b0]">
          <span className="relative flex h-2 w-2"><span className="absolute inset-0 animate-ping rounded-full bg-[#22c55e]" /><span className="relative h-2 w-2 rounded-full bg-[#22c55e]" /></span>
          {t('socket conectado', 'socket connected')} · uv_update
        </span>
      </header>

      <div className="grid flex-1 grid-cols-[1fr_1.55fr] gap-5">
        <div className="flex flex-col items-center justify-between rounded-3xl border border-white/8 bg-[#111833] p-6">
          <div className="self-start font-mono text-[12px] uppercase tracking-[.14em] text-[#8b93b0]">{t('Índice UV actual', 'Current UV index')}</div>
          <div className="relative mt-6">
            <Gauge uv={uv} color={L.color} />
            <div className="absolute inset-x-0 bottom-0 text-center">
              <motion.div key={uv} initial={{ opacity: 0.4, y: 6 }} animate={{ opacity: 1, y: 0 }} translate="no" className="text-[64px] font-bold leading-none tracking-tight" style={{ color: L.color }}>
                {uv.toFixed(2)}
              </motion.div>
            </div>
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={L.key} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="mt-4 text-center">
              <div className="text-[22px] font-bold" style={{ color: L.color }}>{t(...L.name)}</div>
              <div className="text-[14px] text-[#8b93b0]">{t(...L.advice)}</div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex flex-col rounded-3xl border border-white/8 bg-[#111833] p-6">
          <div className="flex items-center justify-between">
            <div className="font-mono text-[12px] uppercase tracking-[.14em] text-[#8b93b0]">{t('Historial', 'History')} · /graphs</div>
            <div className="flex gap-3 text-[12px] text-[#8b93b0]">{LEVELS.map((l) => <span key={l.key} className="flex items-center gap-1"><span className="h-2 w-2 rounded-full" style={{ background: l.color }} />{t(...l.name)}</span>)}</div>
          </div>
          <svg viewBox={`0 -10 ${W} ${H + 20}`} className="mt-5 w-full flex-1">
            {[3, 6, 8, 11].map((t) => <line key={t} x1="0" x2={W} y1={H - (t / 13) * H} y2={H - (t / 13) * H} stroke="#ffffff" strokeOpacity=".06" />)}
            <defs>
              <linearGradient id="solfill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#ffc14d" stopOpacity=".35" /><stop offset="1" stopColor="#ffc14d" stopOpacity="0" /></linearGradient>
            </defs>
            <motion.path animate={{ d: d + ` L${W} ${H} L0 ${H} Z` }} transition={{ duration: 0.6 }} fill="url(#solfill)" />
            <motion.path animate={{ d }} transition={{ duration: 0.6 }} fill="none" stroke="#ffc14d" strokeWidth="3.5" strokeLinejoin="round" />
            <motion.circle animate={{ cx: pts.at(-1)[0], cy: pts.at(-1)[1], fill: L.color }} r="7" transition={{ duration: 0.6 }} />
          </svg>
        </div>
      </div>

      <div className="grid grid-cols-[1.55fr_1fr] gap-5">
        <div className="grid grid-cols-5 gap-3">
          {LEVELS.map((l, k) => (
            <div key={l.key} className="rounded-2xl border p-3 transition-colors duration-500" style={{ borderColor: k === level ? l.color : 'rgba(255,255,255,.08)', background: k === level ? `${l.color}1a` : '#111833' }}>
              <span className="block h-4 w-4 rounded-full transition-shadow duration-500" style={{ background: l.color, boxShadow: k === level ? `0 0 18px ${l.color}` : 'none', opacity: k === level ? 1 : 0.35 }} />
              <div className="mt-3 text-[15px] font-bold">{t(...l.name)}</div>
              <div className="font-mono text-[11px] text-[#8b93b0]">{t('Relé', 'Relay')} D{k + 3}</div>
            </div>
          ))}
        </div>
        <div translate="no" className="rounded-2xl border border-white/8 bg-[#060a16] p-4 font-mono text-[13px] leading-relaxed">
          <div className="text-[#8b93b0]">POST /api/uv · 200</div>
          <div>{'{'}</div>
          <div className="pl-4">"uv_index": <span className="text-[#ffc14d]">{uv.toFixed(2)}</span>,</div>
          <div className="pl-4">"voltage": <span className="text-[#ffc14d]">{(uv / 15 * 4.6).toFixed(3)}</span>,</div>
          <div className="pl-4">"danger_level": <span className="text-[#7dd3fc]">"{L.key}"</span></div>
          <div>{'}'}</div>
        </div>
      </div>
    </div>
  )
}

/** The physical prototype: relay "traffic light" + OLED + gauge. */
export function SolmaforoDevice({ feed }) {
  const { t } = useLang()
  const { uv, level } = feed
  const L = LEVELS[level]
  return (
    <div className="relative flex aspect-[5/4] gap-[5%] rounded-[8%] border border-white/12 bg-[linear-gradient(160deg,#1a2140,#0d1226)] p-[6%] shadow-[0_40px_70px_-20px_rgba(0,0,0,.85)]">
      <div className="flex h-full flex-col items-center justify-between rounded-full bg-[#070a14] px-[5%] py-[8%]">
        {[...LEVELS].reverse().map((l) => {
          const on = l.key === L.key
          return (
            <span
              key={l.key}
              className="aspect-square h-[15%] rounded-full transition-all duration-500"
              style={{ background: l.color, opacity: on ? 1 : 0.18, boxShadow: on ? `0 0 22px 4px ${l.color}` : 'none' }}
            />
          )
        })}
      </div>
      <div className="flex flex-1 flex-col gap-[6%]">
        <div className="rounded-[10%] border border-white/10 bg-black p-[7%] font-mono text-[clamp(7px,0.9vw,12px)] leading-[1.5] text-[#7dd3fc]">
          <div className="border-b border-[#7dd3fc]/25 pb-[3%] text-white/80">SOLMAFORO UAM</div>
          <div className="mt-[4%]">{t('V Neto', 'Net V')}: {(uv / 15 * 4.6).toFixed(3)}V</div>
          <div className="text-[1.6em] font-bold text-[#bae6fd]">UV: {uv.toFixed(1)}</div>
          <div>{t('RIESGO', 'RISK')}: {L.key}<span className="caret">_</span></div>
        </div>
        <div className="mt-auto text-center">
          <div className="font-mono text-[clamp(6px,0.7vw,10px)] uppercase tracking-[.2em] text-white/40">Arduino UNO R4 WiFi</div>
        </div>
      </div>
    </div>
  )
}
