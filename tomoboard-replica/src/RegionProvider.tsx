import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { RegionContext, type Region } from './region-context'

export function RegionProvider({ children }: { children: ReactNode }) {
  const [region, setRegion] = useState<Region>('US')
  const value = useMemo(() => ({ region, setRegion }), [region])
  return <RegionContext.Provider value={value}>{children}</RegionContext.Provider>
}
