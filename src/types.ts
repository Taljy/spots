export type SpotType =
  | 'TRAILS'
  | 'BIKEPARKS'
  | 'PUMPTRACKS'
  | 'VERLEIH'
  | 'LADESTATIONEN'
  | 'HOTELS'
  | 'BIKE-SHOPS'
  | 'BEKLEIDUNG'

export type Difficulty = 'einsteiger' | 'fortgeschritten' | 'profi'
export type TrailStyle = 'flow' | 'tech' | 'gemischt'

export interface SpotLink {
  label: string
  url: string
}

export interface SpotProperties {
  difficulty?: Difficulty
  style?: TrailStyle
  lengthKm?: number
  elevationM?: number
  hasLift?: boolean
  hasDemoBikes?: boolean
  hasVerleih?: boolean
  bikeStorage?: boolean
  brands?: string[]
  openingHours?: string
  cashOnly?: boolean
}

export interface Spot {
  id: string
  type: SpotType
  name: string
  /** [longitude, latitude] */
  coordinates: [number, number]
  region: string
  description: string
  properties?: SpotProperties
  links?: SpotLink[]
  notes?: string
  lastVerified?: string
}
