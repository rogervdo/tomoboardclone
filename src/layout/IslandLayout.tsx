import type { ComponentType, SVGProps } from 'react'
import { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import AnimatedCloudBackdrop from '../components/AnimatedCloudBackdrop'
import {
  IconCatalog,
  IconCloudOff,
  IconCloudUi,
  IconHome,
  IconIsland,
  IconPerson,
  IconSettings,
} from '../components/NavbarIcons'
import { RegionProvider } from '../RegionProvider'

type NavItem = {
  to: string
  label: string
  end?: boolean
  Icon: ComponentType<SVGProps<SVGSVGElement>>
}

const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Home', end: true, Icon: IconHome },
  { to: '/gallery', label: 'Gallery', Icon: IconCatalog },
  { to: '/about', label: 'About', Icon: IconPerson },
  { to: '/my-island', label: 'My Island', Icon: IconIsland },
  { to: '/settings', label: 'Settings', Icon: IconSettings },
]

function desktopNavClass(isActive: boolean) {
  return [
    'flex items-center gap-2 rounded-[1.5rem] px-6 py-3 font-display font-bold transition-all duration-300',
    'active:scale-[0.97] active:transition-transform active:duration-500',
    isActive
      ? 'scale-105 bg-tomodachi-orange text-white'
      : 'text-slate-500 hover:bg-white/50 hover:text-slate-700',
  ].join(' ')
}

function mobileNavClass(isActive: boolean) {
  return [
    'flex shrink-0 items-center justify-center rounded-full p-3.5 transition-all duration-300',
    'active:scale-95 active:transition-transform active:duration-500',
    isActive ? 'scale-110 bg-tomodachi-orange text-white' : 'text-slate-400 hover:text-slate-600',
  ].join(' ')
}

function IslandShell() {
  const { pathname } = useLocation()
  const [animationsEnabled, setAnimationsEnabled] = useState(true)

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname])

  return (
    <div className="island-gradient relative flex min-h-[100dvh] flex-col overflow-x-hidden">
      <AnimatedCloudBackdrop enabled={animationsEnabled} />

      <header className="relative z-10 mx-auto flex w-full max-w-7xl shrink-0 items-center justify-between px-4 py-4 sm:px-6 sm:py-6">
        <div className="flex items-center gap-4">
          <NavLink to="/" end className="group relative block cursor-pointer" aria-label="Portfolio home">
            <img
              src="/logo.png"
              alt="Tomoboard"
              className="h-auto w-32 transition-all duration-500 group-hover:scale-110 group-hover:rotate-2 sm:w-48"
              width={192}
              height={149}
              decoding="async"
            />
          </NavLink>
        </div>

        <div className="flex items-center gap-4">
          <nav
            aria-label="Main"
            className="hidden items-center gap-2 rounded-[2rem] border-4 border-white bg-white/80 p-2 backdrop-blur-sm lg:flex"
          >
            {NAV_ITEMS.map(({ to, label, end, Icon }) => (
              <NavLink key={to} to={to} end={end ?? false} className={({ isActive }) => desktopNavClass(isActive)}>
                <Icon className="h-5 w-5" />
                <span className="whitespace-nowrap">{label}</span>
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            className={`rounded-2xl border-4 border-white p-3 transition-all duration-500 ease-out active:scale-95 sm:p-4 ${animationsEnabled ? 'bg-tomodachi-blue text-white' : 'bg-slate-200 text-slate-500'}`}
            title={animationsEnabled ? 'Disable background animations' : 'Enable background animations'}
            aria-pressed={animationsEnabled}
            onClick={() => setAnimationsEnabled((v) => !v)}
          >
            {animationsEnabled ? (
              <IconCloudOff className="h-5 w-5 sm:h-6 sm:w-6" />
            ) : (
              <IconCloudUi className="h-5 w-5 sm:h-6 sm:w-6" />
            )}
          </button>
        </div>
      </header>

      <main className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 pb-32 sm:px-6 md:pb-12">
        <Outlet />
      </main>

      <nav
        aria-label="Main"
        className="fixed bottom-6 left-1/2 z-50 flex max-w-[95vw] -translate-x-1/2 items-center gap-1.5 overflow-x-auto rounded-[2.5rem] border-4 border-white bg-white/95 p-2 backdrop-blur-md no-scrollbar md:hidden"
      >
        {NAV_ITEMS.map(({ to, end, Icon }) => (
          <NavLink key={to} to={to} end={end ?? false} className={({ isActive }) => mobileNavClass(isActive)}>
            <Icon className="h-5 w-5" />
          </NavLink>
        ))}
      </nav>
    </div>
  )
}

export default function IslandLayout() {
  return (
    <RegionProvider>
      <IslandShell />
    </RegionProvider>
  )
}
