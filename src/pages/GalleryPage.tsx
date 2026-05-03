import { useEffect } from 'react'
import { PortfolioProjectCard } from '../components/PortfolioProjectCard'
import { PORTFOLIO_PROJECTS } from '../portfolio-data'

export default function GalleryPage() {
  useEffect(() => {
    document.title = 'Gallery · Portfolio'
  }, [])

  return (
    <div className="space-y-5 sm:space-y-6">
      <section className="tomodachi-panel p-6 sm:p-8 md:p-10">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-tomodachi-blue sm:text-sm">
          Portfolio gallery
        </p>
        <h1 className="mb-4 font-display text-3xl font-bold text-slate-800 sm:text-4xl">
          Projects & experiments
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
          A simple masonry-style grid of cards. Drop in screenshots later by extending each entry in{' '}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm">portfolio-data.ts</code> with an image URL and render it above the gradient stripe.
        </p>
      </section>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {PORTFOLIO_PROJECTS.map((project) => (
          <PortfolioProjectCard key={project.id} project={project} />
        ))}
      </div>

      <footer className="text-center text-[11px] text-tomo-muted sm:text-xs">
        {PORTFOLIO_PROJECTS.length} items · Edit list in <span className="text-slate-600">src/portfolio-data.ts</span>
      </footer>
    </div>
  )
}
