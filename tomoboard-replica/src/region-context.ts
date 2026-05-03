import { createContext } from 'react'

export type Region = 'US' | 'EU'

export type RegionContextValue = {
  region: Region
  setRegion: (r: Region) => void
}

export const RegionContext = createContext<RegionContextValue | null>(null)
