export type PortfolioAccent = 'orange' | 'blue' | 'violet' | 'emerald'

export type PortfolioProject = {
  id: string
  title: string
  tag: string
  description: string
  accent: PortfolioAccent
  year: string
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'island-ui',
    title: 'Island planner UI',
    tag: 'Frontend · Design system',
    description:
      'A playful dashboard shell with glass panels, animated sky backdrop, and responsive navigation patterns.',
    accent: 'orange',
    year: '2026',
  },
  {
    id: 'cloud-sync',
    title: 'Regional sync prototype',
    tag: 'React · State',
    description:
      'Explored lightweight region toggles and persistence hooks for multi-environment prototypes.',
    accent: 'blue',
    year: '2026',
  },
  {
    id: 'social-graph',
    title: 'Relationship graph sketch',
    tag: 'Visualization',
    description:
      'Early SVG-based graph layout for mapping connections—stepping stone to richer canvas tooling.',
    accent: 'violet',
    year: '2025',
  },
  {
    id: 'seo-shell',
    title: 'Marketing section scaffold',
    tag: 'Content · Routing',
    description:
      'Route-driven SEO sections with shared layout—since retired in favor of this portfolio.',
    accent: 'emerald',
    year: '2025',
  },
  {
    id: 'settings-lab',
    title: 'Settings surface',
    tag: 'UX patterns',
    description:
      'Placeholder preferences panel as a hook for theme, imports, and backup flows later on.',
    accent: 'blue',
    year: '2026',
  },
  {
    id: 'mobile-nav',
    title: 'Thumb-friendly nav',
    tag: 'Mobile · A11y',
    description:
      'Bottom sheet–style pill navigation with reduced-motion friendly backdrop controls.',
    accent: 'orange',
    year: '2026',
  },
]

export const SKILL_TAGS = [
  'TypeScript',
  'React',
  'Vite',
  'Tailwind CSS',
  'Routing',
  'Responsive UI',
  'A11y basics',
  'Design tokens',
] as const
