import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { PortfolioProjectCard } from '../components/PortfolioProjectCard'
import { PORTFOLIO_PROJECTS, SKILL_TAGS } from '../portfolio-data'

export default function PortfolioHomePage() {
  const featured = PORTFOLIO_PROJECTS.slice(0, 3)

  useEffect(() => {
    document.title = 'Portfolio'
  }, [])

  return (
    <div className="space-y-5 sm:space-y-6">
      <section className="tomodachi-panel p-6 sm:p-8 md:p-10">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-tomodachi-blue sm:text-sm">
          Developer & builder
        </p>
        <h1 className="mb-4 font-display text-3xl font-bold text-slate-800 sm:text-4xl">
          Hi — I craft thoughtful interfaces and ship reliable frontends.
        </h1>
        <p className="max-w-4xl text-base leading-relaxed text-slate-600 sm:text-lg">
          This site keeps the sunny island aesthetic from the Tomoboard-inspired shell: frosted panels, bold display type,
          and a sky you can calm down when you need less motion. Below is a sampler of project cards; the full grid lives
          on the gallery tab.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/gallery"
            className="tomodachi-button inline-flex items-center justify-center no-underline hover:opacity-95"
          >
            View gallery
          </Link>
          <Link
            to="/about"
            className="inline-flex items-center justify-center rounded-2xl border-4 border-white bg-white/70 px-5 py-3 font-display font-bold text-tomo-heading backdrop-blur-sm transition-colors hover:bg-white"
          >
            About me
          </Link>
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-[1fr_min(280px,100%)] lg:gap-6">
        <section className="tomodachi-panel flex flex-col p-6 sm:p-8 md:p-10">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200/90 pb-5">
            <div>
              <h2 className="font-display text-3xl font-bold text-slate-800 sm:text-4xl">Featured work</h2>
              <p className="mt-2 max-w-xl text-sm text-tomo-muted sm:text-base">
                Three highlights from the gallery — swap titles and copy in <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">portfolio-data.ts</code>.
              </p>
            </div>
            <Link
              to="/gallery"
              className="font-display inline-flex shrink-0 items-center gap-2 rounded-full border-2 border-tomodachi-blue bg-white px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.14em] text-tomodachi-blue transition-colors hover:bg-sky-50 sm:px-5 sm:text-[11px]"
            >
              Open gallery →
            </Link>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-1 md:grid-cols-3">
            {featured.map((project) => (
              <PortfolioProjectCard key={project.id} project={project} compact />
            ))}
          </div>
        </section>

        <aside className="flex flex-col gap-4">
          <div className="tomodachi-panel p-5 sm:p-6">
            <h3 className="font-display text-lg font-black text-tomo-heading">Skills</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {SKILL_TAGS.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-slate-200/90 bg-white/80 px-3 py-1.5 text-[11px] font-semibold text-slate-700"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>
          <div className="tomodachi-panel border-tomodachi-orange/30 p-5 sm:p-6">
            <h3 className="font-display text-lg font-black text-tomo-heading">Contact</h3>
            <p className="mt-2 text-sm leading-relaxed text-tomo-muted">
              Replace with your preferred channel — email, Cal.com, or LinkedIn.
            </p>
            <a
              href="mailto:hello@example.com"
              className="mt-4 inline-flex font-display font-bold text-tomodachi-orange underline-offset-2 hover:underline"
            >
              hello@example.com
            </a>
          </div>
        </aside>
      </div>

      <section className="tomodachi-panel flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <h3 className="font-display text-xl font-black text-tomo-heading sm:text-2xl">Tomoboard replica reference</h3>
          <p className="mt-2 max-w-xl text-sm text-tomo-muted sm:text-base">
            The original “My Island” layout is preserved under its own tab for side-by-side comparison or future experiments.
          </p>
        </div>
        <Link to="/my-island" className="tomodachi-button-blue inline-flex items-center justify-center no-underline hover:opacity-95">
          Open My Island
        </Link>
      </section>

      <footer className="text-center text-[11px] text-tomo-muted sm:text-xs">
        Portfolio shell · Inspired by{' '}
        <a href="https://www.tomoboard.com/" className="text-tomodachi-blue underline">
          tomoboard.com
        </a>{' '}
        visual language (unofficial)
      </footer>
    </div>
  )
}
