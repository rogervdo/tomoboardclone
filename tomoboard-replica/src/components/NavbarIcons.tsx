import type { SVGProps } from 'react'

export function IconHome(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden {...props}>
      <path d="M3 11 12 3l9 8v10a1 1 0 0 1-1 1h-6v-7H10v7H4a1 1 0 0 1-1-1V11Z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function IconPerson(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden {...props}>
      <circle cx="12" cy="8" r="4" strokeLinecap="round" />
      <path d="M6 21v-2a6 6 0 0 1 12 0v2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function IconIsland(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden {...props}>
      <path d="M3 21h18M6 21V10l6-7 6 7v11" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 21v-4h4v4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function IconCatalog(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden {...props}>
      <path d="M4 6h16M6 11h15M12 21V6M15 21V6m-6 10h9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function IconSettings(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden {...props}>
      <circle cx="12" cy="12" r="3" strokeLinecap="round" />
      <path d="m12 1 1 2.5M21 11l-2.6-.9M21 13l-2.6.9M12 21l1-2.6M12 21l-1-2.6M3 13l2.6.9M3 11l2.6-.9M12 1l-1 2.6" strokeLinecap="round" />
    </svg>
  )
}

export function IconCloudUi(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M18.42 18.005C21.06 17.58 23 15.294 23 12.597 23 9.698 20.834 7.397 17.974 7.047 17.4 4.363 14.957 2.4 12 2.4c-3.22 0-5.892 2.43-6.294 5.596C3.087 8.497 1 10.86 1 13.694 1 16.582 3.053 18.974 6.03 18.995h12.39z" />
    </svg>
  )
}

/** Shown when sky animations are running (matches “disable animations” affordance on tomoboard.com). */
export function IconCloudOff(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden {...props}>
      <path d="M3 3l18 18M8.5 8.5A4 4 0 0 0 6 16h12.5" strokeLinecap="round" strokeLinejoin="round" />
      <path
        d="M16 16a4 4 0 0 0-6.33-3.29M8.01 5.55A7 7 0 0 1 19 11M12 2v2m0 12v6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
