import type { CSSProperties } from 'react'

/**
 * Drifting clouds — structure matches bundled `jk` in
 * `reference/scraped-html/main-Cm5Evnv5.js`; values are fixed for stable renders.
 */
const CLOUD_SPEC = Array.from({ length: 14 }).map((_, i) => ({
  id: i,
  x: ((i * 37) % 101) + (i % 5) * 3,
  y: ((i * 23) % 52) + (i % 4),
  scale: 0.65 + ((i * 17) % 14) / 10,
  duration: 62 + ((i * 19) % 95),
  delay: -((i * 31) % 115),
}))

export default function AnimatedCloudBackdrop({ enabled }: { enabled: boolean }) {
  if (!enabled) return null

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {CLOUD_SPEC.map((c) => (
        <div
          key={c.id}
          className="absolute will-change-transform animate-tomo-cloud"
          style={
            {
              top: `${c.y}%`,
              '--sx': String(c.x),
              '--tomo-dur': `${c.duration}s`,
              '--tomo-delay': `${c.delay}s`,
            } as CSSProperties & Record<'--sx' | '--tomo-dur' | '--tomo-delay', string>
          }
        >
          <div className="relative" style={{ transform: `scale(${c.scale})` }}>
            <div className="h-10 w-24 rounded-full bg-white" />
            <div className="absolute -top-5 left-4 h-12 w-12 rounded-full bg-white" />
            <div className="absolute -top-7 left-10 h-16 w-16 rounded-full bg-white" />
            <div className="absolute -top-4 left-20 h-10 w-10 rounded-full bg-white" />
          </div>
        </div>
      ))}
    </div>
  )
}
