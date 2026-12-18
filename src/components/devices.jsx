import { useLayoutEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'

/** Renders children at a fixed design size and scales them to fit the box. */
export function Scaled({ width, height, children, className = '', style }) {
  const ref = useRef(null)
  const [scale, setScale] = useState(0)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => setScale(el.clientWidth / width)
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [width])
  return (
    <div
      ref={ref}
      className={`relative overflow-hidden ${className}`}
      style={{ aspectRatio: `${width} / ${height}`, ...style }}
    >
      <div
        style={{
          width,
          height,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
          position: 'absolute',
          inset: 0,
        }}
      >
        {children}
      </div>
    </div>
  )
}

export function Laptop({ children, lid, url }) {
  return (
    <div className="relative w-full" style={{ perspective: '2200px' }}>
      <motion.div
        style={{ rotateX: lid, transformOrigin: '50% 100%' }}
        className="relative mx-auto w-[88%] rounded-t-[clamp(10px,1.6vw,22px)] bg-[#0e0e10] p-[1.3%] pb-[2.2%] shadow-[0_40px_80px_-30px_rgba(0,0,0,.8)] ring-1 ring-white/12"
      >
        <span className="absolute left-1/2 top-[0.55%] h-[0.55%] min-h-[3px] w-[0.55%] min-w-[3px] -translate-x-1/2 rounded-full bg-[#2a2a2e]" />
        <div className="overflow-hidden rounded-[3px] bg-black">
          {url && (
            <div className="flex h-[clamp(14px,2.1vw,28px)] items-center gap-[0.6%] bg-[#1b1b1e] px-[1.2%]">
              <span className="aspect-square h-[30%] rounded-full bg-[#ff5f57]" />
              <span className="aspect-square h-[30%] rounded-full bg-[#febc2e]" />
              <span className="aspect-square h-[30%] rounded-full bg-[#28c840]" />
              <span className="mx-auto rounded-md bg-white/8 px-[2%] py-[0.25%] font-mono text-[clamp(6px,0.75vw,11px)] text-white/55">
                {url}
              </span>
            </div>
          )}
          <Scaled width={1200} height={720}>
            {children}
          </Scaled>
        </div>
      </motion.div>
      {/* base */}
      <div className="relative z-10 mx-auto -mt-px h-[clamp(8px,1.25vw,16px)] w-full rounded-b-[40%_100%] bg-[linear-gradient(180deg,#3a3a3f_0%,#2a2a2e_45%,#151517_100%)] shadow-[0_24px_40px_-12px_rgba(0,0,0,.9)]">
        <div className="absolute left-1/2 top-0 h-[45%] w-[14%] -translate-x-1/2 rounded-b-[10px] bg-[#1d1d20]" />
        <div className="absolute inset-x-0 top-0 h-px bg-white/25" />
      </div>
    </div>
  )
}

export function Phone({ children, className = '', style }) {
  return (
    <div
      className={`relative bg-[#0e0e10] p-[3.4%] shadow-[0_40px_70px_-20px_rgba(0,0,0,.85)] ring-1 ring-white/15 ${className}`}
      style={{ borderRadius: '15% / 7%', ...style }}
    >
      <div className="relative overflow-hidden" style={{ borderRadius: '12% / 5.6%' }}>
        <Scaled width={390} height={844}>
          {children}
        </Scaled>
        <div className="absolute left-1/2 top-[1.6%] h-[3.6%] w-[31%] -translate-x-1/2 rounded-full bg-black" />
      </div>
      <span className="absolute -right-[1.4%] top-[22%] h-[9%] w-[1.4%] rounded-r-sm bg-[#1a1a1d]" />
      <span className="absolute -left-[1.4%] top-[18%] h-[6%] w-[1.4%] rounded-l-sm bg-[#1a1a1d]" />
      <span className="absolute -left-[1.4%] top-[26%] h-[6%] w-[1.4%] rounded-l-sm bg-[#1a1a1d]" />
    </div>
  )
}

export function StatusBar({ dark = false }) {
  const c = dark ? '#fff' : '#0f172a'
  return (
    <div className="flex h-[54px] items-end justify-between px-8 pb-2 text-[15px] font-semibold" style={{ color: c }}>
      <span style={{ fontFamily: 'system-ui, sans-serif' }}>9:41</span>
      <span className="flex items-center gap-1.5">
        <svg width="18" height="12" viewBox="0 0 18 12" fill={c}><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5" width="3" height="7" rx="1"/><rect x="10" y="2.5" width="3" height="9.5" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>
        <svg width="26" height="12" viewBox="0 0 26 12"><rect x=".5" y=".5" width="22" height="11" rx="3" fill="none" stroke={c} strokeOpacity=".4"/><rect x="2" y="2" width="17" height="8" rx="2" fill={c}/><rect x="23.5" y="4" width="2" height="4" rx="1" fill={c} fillOpacity=".4"/></svg>
      </span>
    </div>
  )
}
