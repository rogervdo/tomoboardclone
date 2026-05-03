import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { SKILL_TAGS } from '../portfolio-data'

export default function AboutPage() {
  useEffect(() => {
    document.title = 'About · Portfolio'
  }, [])

  return (
    <div className="space-y-5 sm:space-y-6">
      <section className="tomodachi-panel p-6 sm:p-8 md:p-10">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-tomodachi-blue sm:text-sm">
          About
        </p>
        <h1 className="mb-4 font-display text-3xl font-bold text-slate-800 sm:text-4xl">
          A short introduction
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
          Replace this paragraph with your story: what you build, what industries you care about, and what you are looking
          for next. The layout mirrors the hero panel from the My Island page — same typography rhythm and generous padding.
        </p>
      </section>

      <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
        <section className="tomodachi-panel p-6 sm:p-8 md:p-10">
          <h2 className="font-display text-2xl font-black text-tomo-heading">Now</h2>
          <ul className="mt-5 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            <li className="flex gap-3">
              <span className="font-display shrink-0 font-bold text-tomodachi-orange">—</span>
              <span>Shipping UI in React + TypeScript with Tailwind for rapid iteration.</span>
            </li>
            <li className="flex gap-3">
              <span className="font-display shrink-0 font-bold text-tomodachi-orange">—</span>
              <span>Interested in accessible patterns, performance budgets, and clear design tokens.</span>
            </li>
            <li className="flex gap-3">
              <span className="font-display shrink-0 font-bold text-tomodachi-orange">—</span>
              <span>Based wherever you are — update this line.</span>
            </li>
          </ul>
        </section>

        <section className="tomodachi-panel p-6 sm:p-8 md:p-10">
          <h2 className="font-display text-2xl font-black text-tomo-heading">Stack snapshot</h2>
          <p className="mt-3 text-sm text-tomo-muted sm:text-base">
            Pulled from the same list as the home page — single source in code keeps things honest.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {SKILL_TAGS.map((tag) => (
              <li
                key={tag}
                className="rounded-[1rem] border-[3px] border-white bg-sky-50/70 px-4 py-2 text-xs font-bold text-slate-800 sm:text-sm"
              >
                {tag}
              </li>
            ))}
          </ul>
          <Link
            to="/gallery"
            className="mt-8 inline-flex font-display font-bold text-tomodachi-blue underline-offset-2 hover:underline"
          >
            See work in the gallery →
          </Link>
        </section>
      </div>

      <footer className="text-center text-[11px] text-tomo-muted sm:text-xs">
        <Link to="/" className="text-tomodachi-blue hover:underline">
          ← Back home
        </Link>
      </footer>
    </div>
  )
}
