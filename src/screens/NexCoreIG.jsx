import { motion } from 'motion/react'
import { ChevronDown, ChevronLeft, Bell, MoreHorizontal, Grid3x3, SquareUser, UserPlus, Link2 } from 'lucide-react'
import { StatusBar } from '../components/devices'
import { useLang } from '../i18n'
import { NexCoreMark } from '../sections/NexCore'

const cyan = '#00d4ff'

function Wordmark({ size = 14 }) {
  return (
    <span className="font-bold tracking-[-0.03em]" style={{ fontSize: size }}>
      Nex<span style={{ color: cyan }}>Core</span>
    </span>
  )
}

/** Instagram profile of @nexcore.dev, rebuilt from the screenshot. */
export function NexCoreInstagram({ active }) {
  const { t } = useLang()
  const fade = (d) => ({
    initial: { opacity: 0, y: 10 },
    animate: active ? { opacity: 1, y: 0 } : {},
    transition: { delay: d, duration: 0.5 },
  })
  return (
    <div className="flex h-full w-full flex-col bg-[#0c0c14] font-sans text-white" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <StatusBar dark />
      <div className="flex items-center gap-3 px-4 pb-4 pt-3">
        <ChevronLeft className="h-7 w-7" />
        <span className="flex-1 text-[22px] font-bold">nexcore.dev</span>
        <Bell className="h-6 w-6" />
        <MoreHorizontal className="ml-3 h-6 w-6" />
      </div>

      <div className="flex items-center gap-6 px-4">
        <motion.div {...fade(0.2)} className="relative shrink-0">
          <div className="grid h-[92px] w-[92px] place-items-center rounded-full bg-[radial-gradient(circle_at_50%_30%,#123044,#0a1420)]">
            <div className="flex flex-col items-center">
              <NexCoreMark className="h-9 w-9" animate={false} />
              <Wordmark size={12} />
            </div>
          </div>
          <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-md border-2 border-[#0c0c14] bg-[#3b82f6] px-1.5 text-[10px] font-bold">NEW</span>
        </motion.div>
        <div className="flex-1">
          <div className="text-[15px] font-semibold">NexCore Dev</div>
          <div className="mt-2 grid grid-cols-3 text-[14px] leading-tight">
            {[['1', 'post'], ['6', 'followers'], ['0', 'following']].map(([n, l], i) => (
              <motion.div key={l} {...fade(0.3 + i * 0.08)}>
                <div className="text-[17px] font-semibold">{n}</div>
                <div className="text-white/85">{l}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <motion.div {...fade(0.55)} className="mt-5 space-y-0.5 px-4 text-[14px] leading-snug">
        <div className="text-white/55">Software Company</div>
        <div>💻 {t('Desarrollo que hace crecer negocios', 'Development that grows businesses')}</div>
        <div>📱 Apps · 🌐 Web · ⚙️ {t('Automatización', 'Automation')}</div>
        <div>🤝 {t('Soluciones para pequeñas empresas', 'Solutions for small businesses')}</div>
        <div>📁 {t('Portafolio & Contacto', 'Portfolio & Contact')} ↓</div>
        {t(<div className="pt-1 font-semibold">See Translation</div>, null)}
        <div className="flex items-center gap-1.5 pt-1 font-semibold"><Link2 className="h-4 w-4 -rotate-45" /> github.com/daamaleman and 1 more</div>
        <div className="flex items-center gap-1.5 pt-1.5">
          <span className="grid h-4 w-4 place-items-center rounded-full border border-white text-[10px] font-bold">f</span>
          <span className="font-semibold">NexCore · Software &amp; Apps</span>
          <span className="text-white/55">3 recent posts</span>
        </div>
      </motion.div>

      <motion.div {...fade(0.75)} className="mt-6 flex gap-1.5 px-4 text-[14px] font-semibold">
        <span className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-white/12 py-2">Following <ChevronDown className="h-4 w-4" /></span>
        <span className="flex flex-1 items-center justify-center rounded-lg bg-white/12 py-2">Message</span>
        <span className="grid w-9 place-items-center rounded-lg bg-white/12"><UserPlus className="h-4 w-4" /></span>
      </motion.div>

      <div className="mt-5 grid grid-cols-2 border-b border-white/10">
        <span className="flex justify-center border-b-2 border-white pb-2.5"><Grid3x3 className="h-6 w-6" /></span>
        <span className="flex justify-center pb-2.5 text-white/55"><SquareUser className="h-6 w-6" /></span>
      </div>

      <div className="grid grid-cols-3 gap-[2px]">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={active ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 1, type: 'spring', stiffness: 160, damping: 16 }}
          className="flex aspect-[4/5] flex-col items-center justify-center gap-1 bg-[radial-gradient(circle_at_50%_40%,#10283a,#0a0f1a)]"
        >
          <NexCoreMark className="h-12 w-12" animate={false} />
          <Wordmark size={16} />
        </motion.div>
      </div>
    </div>
  )
}
