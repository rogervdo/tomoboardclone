import type { ReactNode, SVGProps } from 'react'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useRegion } from '../useRegion'

function IconPlus(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden {...props}>
      <path d="M12 5v14M5 12h14" strokeLinecap="round" />
    </svg>
  )
}

function IconUsers(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden {...props}>
      <path
        d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm14 11v-2a4 4 0 0 0-3-3.87M21 13a4 4 0 1 0-8 0"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function IconShuffle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden {...props}>
      <path
        d="M16 4h4v4M8 20H4v-4m0-8V4h4m8 16h4v-4M4 8h4l2-2m8 12h-4l2-2M8 8H4m16 8h4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function IconPencil(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden {...props}>
      <path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L8 17l-4 1 1-4 11.5-11.5Z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function IconHeart(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden {...props}>
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l9.72 9.72 9.72-9.72a5.5 5.5 0 0 0 0-7.78 5.5 5.5 0 0 0-7.78-.04l-.04-.04Z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function StatTile({
  label,
  value,
  icon,
  tone,
}: {
  label: string
  value: number
  icon: ReactNode
  tone: 'sky' | 'violet'
}) {
  const frost =
    tone === 'sky'
      ? 'border-[5px] border-white/95 bg-sky-50/55 backdrop-blur-3xl backdrop-saturate-150'
      : 'border-[5px] border-white/95 bg-fuchsia-50/45 backdrop-blur-3xl backdrop-saturate-150'
  const iconStroke = tone === 'sky' ? 'text-sky-600' : 'text-pink-500'

  return (
    <div className={`flex flex-row items-center gap-4 rounded-[1.75rem] ${frost} p-4 sm:gap-5 sm:p-5`}>
      <span
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white sm:h-13 sm:w-13 ${iconStroke}`}
      >
        {icon}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-tomo-muted sm:text-[10px]">{label}</span>
        <p className="font-display text-4xl font-black leading-none tracking-tight text-slate-900 sm:text-5xl">{value}</p>
      </div>
    </div>
  )
}

/** Original Tomoboard-style “My Island” replica — kept for reference. */
export default function MyIslandPage() {
  const { region, setRegion } = useRegion()
  const miis = 0
  const connections = 0
  const population = 70
  const currentPop = miis

  useEffect(() => {
    document.title = 'My Island · Portfolio reference UI'
  }, [])

  return (
    <div className="space-y-5 sm:space-y-6">
      <section className="tomodachi-panel p-6 sm:p-8 md:p-10">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-tomodachi-blue sm:text-sm">
          Tomodachi Life planner
        </p>
        <h1 className="mb-4 font-display text-3xl font-bold text-slate-800 sm:text-4xl">
          Track your Tomodachi Life island with Tomoboard
        </h1>
        <p className="max-w-4xl text-base leading-relaxed text-slate-600 sm:text-lg">
          Tomoboard helps you organize islanders, personalities, friendships, romances, events, and island notes in one
          place. Use it as a Tomodachi Life island planner, relationship tracker, and social map for your island.
        </p>
      </section>

      <div className="grid gap-5 lg:grid-cols-[1fr_min(300px,100%)] lg:gap-6">
        <section className="tomodachi-panel flex flex-col p-6 sm:p-8 md:p-10">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200/90 pb-5">
            <div className="flex items-start gap-2 sm:gap-2.5">
              <h2 className="line-clamp-2 wrap-break-word text-3xl font-bold text-slate-800 sm:text-4xl">My Island</h2>
              <button
                type="button"
                className="rounded-lg border border-slate-200 bg-slate-50 p-2 text-tomo-muted transition-colors hover:border-slate-300 hover:bg-slate-100 hover:text-tomo-heading"
                title="Rename island"
                aria-label="Edit island name"
              >
                <IconPencil className="h-4 w-4 sm:h-[1.15rem] sm:w-[1.15rem]" />
              </button>
            </div>
            <button
              type="button"
              className="font-display inline-flex items-center gap-2 rounded-full border-2 border-tomodachi-blue bg-white px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.14em] text-tomodachi-blue transition-colors hover:bg-sky-50 sm:px-5 sm:text-[11px]"
            >
              <IconShuffle className="h-4 w-4 shrink-0" aria-hidden />
              Switch islands
            </button>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <span className="text-[9px] font-bold uppercase tracking-[0.26em] text-tomo-muted sm:text-[10px]">
              Regional settings
            </span>
            <div className="inline-flex rounded-full border border-slate-200 bg-slate-100 p-1">
              <button
                type="button"
                aria-pressed={region === 'US'}
                onClick={() => setRegion('US')}
                className={`rounded-full px-5 py-2 text-[11px] font-bold transition-colors sm:text-xs ${region === 'US' ? 'bg-tomodachi-blue text-white' : 'bg-transparent text-tomo-muted hover:text-tomo-heading'}`}
              >
                US
              </button>
              <button
                type="button"
                aria-pressed={region === 'EU'}
                onClick={() => setRegion('EU')}
                className={`rounded-full px-5 py-2 text-[11px] font-bold transition-colors sm:text-xs ${region === 'EU' ? 'bg-tomodachi-blue text-white' : 'bg-transparent text-tomo-muted hover:text-tomo-heading'}`}
              >
                EU
              </button>
            </div>
          </div>

          <p className="mt-5 text-center text-xs italic leading-snug text-tomo-muted sm:text-left sm:text-[13px] md:mt-6">
            Your island community is thriving!
          </p>

          <div className="mt-8 space-y-3 md:mt-10">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-tomo-heading sm:text-[10px]">
                Population progress
              </span>
              <span className="font-display text-2xl font-black tabular-nums tracking-tight text-tomodachi-orange sm:text-[1.85rem] md:text-[2rem]">
                {currentPop}{' '}
                <span className="text-base font-bold text-tomo-muted sm:text-lg md:text-xl">/ {population}</span>
              </span>
            </div>
            <div className="h-5 w-full rounded-full bg-slate-200 p-1 sm:h-5.5">
              <div
                className="h-full rounded-full bg-tomodachi-orange transition-[width] duration-500"
                style={{ width: `${Math.min(100, (currentPop / population) * 100)}%` }}
              />
            </div>
          </div>
        </section>

        <div className="flex flex-col gap-4">
          <StatTile label="Miis" value={miis} tone="sky" icon={<IconUsers className="h-7 w-7" strokeWidth={2.25} />} />
          <StatTile
            label="Connections"
            value={connections}
            tone="violet"
            icon={<IconHeart className="h-7 w-7" strokeWidth={2.25} />}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-[minmax(260px,320px)_minmax(0,1fr)] sm:gap-6 lg:grid-cols-[minmax(280px,340px)_minmax(0,1fr)]">
        <section className="tomodachi-panel flex flex-col items-center px-6 py-8 text-center sm:px-8">
          <div className="box-border flex size-23 shrink-0 items-center justify-center rounded-full border-[6px] border-white bg-tomodachi-orange sm:size-26">
            <IconPlus className="size-11 text-white sm:size-12" strokeWidth={2.75} aria-hidden />
          </div>
          <h3 className="font-display mt-6 text-xl font-black text-tomo-heading sm:text-2xl">New Mii</h3>
          <p className="mt-2 max-w-56 text-[11px] leading-snug text-tomo-muted sm:text-xs md:text-[13px]">
            Add a resident to the island.
          </p>
        </section>

        <section className="tomodachi-panel flex flex-col p-6 sm:p-8 md:p-10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-xl font-black text-tomo-heading sm:text-2xl md:text-3xl">New Arrivals</h3>
            <Link
              to="/gallery"
              className="font-display text-[11px] font-bold text-tomodachi-orange transition-opacity hover:opacity-85 sm:text-xs md:text-sm"
            >
              View gallery →
            </Link>
          </div>
          <p className="mt-10 text-center text-[13px] italic leading-relaxed text-tomo-muted sm:mt-12 sm:text-[15px] md:text-base">
            The island is quiet… for now!
          </p>
        </section>
      </div>

      <footer className="text-center text-[11px] text-tomo-muted sm:text-xs">
        Replica UI · Not affiliated with{' '}
        <a href="https://www.tomoboard.com/" className="text-tomodachi-blue underline">
          tomoboard.com
        </a>
      </footer>
    </div>
  )
}
