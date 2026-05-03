# Navbar + layout (extracted from bundled `main-Cm5Evnv5.js`)

Parsed 2026-05-03. The root layout is minified as function `Dk`. Relevant Tailwind class strings:

## Shell

- Root: `min-h-[100dvh] flex flex-col relative island-gradient overflow-x-hidden`

## Header

- `relative px-4 sm:px-6 py-4 sm:py-6 flex justify-between items-center max-w-7xl mx-auto w-full shrink-0`
- Logo `<a href="/">` → `<img src="/logo.png" alt="Tomoboard Logo" class="w-32 sm:w-48 h-auto drop-shadow-lg transition-all duration-500 group-hover:scale-110 group-hover:rotate-2">`

## Desktop nav (`Ia` items)

- Wrapper: `hidden lg:flex items-center gap-2 bg-white/80 backdrop-blur-sm p-2 rounded-[2rem] border-4 border-white shadow-lg`
- Link: `flex items-center gap-2 px-6 py-3 rounded-[1.5rem] font-display font-bold transition-all duration-300`
  - Active: `bg-tomodachi-orange text-white shadow-md scale-105`
  - Inactive: `text-slate-500 hover:bg-white/50 hover:text-slate-700`

## Animation toggle (not “screenshot cloud” only — toggles **background** animations)

- Button: `p-3 sm:p-4 rounded-2xl border-4 border-white shadow-lg transition-all active:scale-95`
  - On: `bg-tomodachi-blue text-white`
  - Off: `bg-slate-200 text-slate-500`

## Mobile bottom nav (`Ra`)

- Wrapper: `md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1.5 bg-white/95 backdrop-blur-md p-2 rounded-[2.5rem] border-4 border-white shadow-2xl max-w-[95vw] overflow-x-auto no-scrollbar`
- Icon-only link: `p-3.5 rounded-full ... transition-all duration-300 shrink-0`
  - Active: `bg-tomodachi-orange text-white shadow-lg scale-110`
  - Inactive: `text-slate-400 hover:text-slate-600`

## Route IDs (SPA state) ↔ paths

Same file maps `dashboard`→`/`, `islanders`→`/island-planner`, `social`→`/social-maps`, `catalog`→`/share-island`, `faq`→`/how-it-works`, `updates`→`/features`, `settings`→`/settings`.
