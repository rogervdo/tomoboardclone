import type { PortfolioAccent, PortfolioProject } from '../portfolio-data'

const accentStyles: Record<
  PortfolioAccent,
  { gradient: string; chip: string }
> = {
  orange: {
    gradient: 'from-amber-100 via-orange-50 to-rose-50',
    chip: 'bg-tomodachi-orange/15 text-orange-800 ring-orange-200/80',
  },
  blue: {
    gradient: 'from-sky-100 via-cyan-50 to-indigo-50',
    chip: 'bg-sky-500/15 text-sky-900 ring-sky-300/70',
  },
  violet: {
    gradient: 'from-violet-100 via-fuchsia-50 to-purple-50',
    chip: 'bg-violet-500/15 text-violet-900 ring-violet-300/70',
  },
  emerald: {
    gradient: 'from-emerald-100 via-teal-50 to-lime-50',
    chip: 'bg-emerald-500/15 text-emerald-900 ring-emerald-300/70',
  },
}

export function PortfolioProjectCard({
  project,
  compact,
}: {
  project: PortfolioProject
  compact?: boolean
}) {
  const a = accentStyles[project.accent]

  return (
    <article
      className={`tomodachi-panel overflow-hidden ${compact ? '' : 'flex h-full flex-col'} transition-transform duration-300 hover:scale-[1.01] hover:shadow-lg/20`}
    >
      <div className={`bg-linear-to-br ${a.gradient} border-b-4 border-white px-5 py-8 sm:px-6 sm:py-10`}>
        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-tomo-muted">{project.year}</p>
        <h3 className={`font-display mt-2 font-black text-tomo-heading ${compact ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl'}`}>
          {project.title}
        </h3>
      </div>
      <div className={`flex flex-1 flex-col gap-3 p-5 sm:p-6 ${compact ? '' : ''}`}>
        <span
          className={`inline-flex w-fit rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wide ring-1 ring-inset ${a.chip}`}
        >
          {project.tag}
        </span>
        <p className={`text-tomo-muted leading-relaxed ${compact ? 'text-xs sm:text-sm' : 'text-sm sm:text-base'}`}>
          {project.description}
        </p>
      </div>
    </article>
  )
}
