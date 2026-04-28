import { bikeparks } from './bikeparks'
import { trails } from './trails'
import { rentals } from './rentals'
import { bikeshops } from './bikeshops'
import { lodging } from './lodging'
import { pumptracks } from './pumptracks'
import { charging } from './charging'
import { apparel } from './apparel'
import type { Spot, SpotType } from '../types'

export const ALL_SPOTS: Spot[] = [
  ...bikeparks,
  ...trails,
  ...rentals,
  ...bikeshops,
  ...lodging,
  ...pumptracks,
  ...charging,
  ...apparel,
]

export function countByType(type: SpotType): number {
  return ALL_SPOTS.filter((s) => s.type === type).length
}

export function findSpotById(id: string): Spot | undefined {
  return ALL_SPOTS.find((s) => s.id === id)
}
