import { create } from 'zustand'
import type { SpotType } from '../types'

export const ALL_TYPES: SpotType[] = [
  'TRAILS',
  'BIKEPARKS',
  'PUMPTRACKS',
  'VERLEIH',
  'LADESTATIONEN',
  'HOTELS',
  'BIKE-SHOPS',
  'BEKLEIDUNG',
]

interface FilterStore {
  activeTypes: Set<SpotType>
  selectedSpotId: string | null
  toggleType: (type: SpotType) => void
  enableAll: () => void
  disableAll: () => void
  selectSpot: (id: string | null) => void
}

export const useFilterStore = create<FilterStore>((set) => ({
  activeTypes: new Set(ALL_TYPES),
  selectedSpotId: null,
  toggleType: (type) =>
    set((state) => {
      const next = new Set(state.activeTypes)
      if (next.has(type)) next.delete(type)
      else next.add(type)
      return { activeTypes: next }
    }),
  enableAll: () => set({ activeTypes: new Set(ALL_TYPES) }),
  disableAll: () => set({ activeTypes: new Set() }),
  selectSpot: (id) => set({ selectedSpotId: id }),
}))
