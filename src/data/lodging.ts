import type { Spot } from '../types'

export const lodging: Spot[] = [
  {
    id: 'hotel-hota-saint-imier',
    type: 'HOTELS',
    name: 'Hota Hotel Saint-Imier',
    coordinates: [6.998866, 47.151380],
    region: 'Jura',
    description: 'Neubau, modern, zentral für Jura-Trips.',
    properties: { bikeStorage: true },
    lastVerified: '2026-04-28',
  },
  {
    id: 'hotel-manoir-porrentruy',
    type: 'HOTELS',
    name: 'Manoir de la Côte-Dieu Porrentruy',
    coordinates: [7.073629, 47.4196757],
    region: 'Jura',
    description: 'B&B, Charme, top Service.',
    lastVerified: '2026-04-28',
  },
  {
    id: 'hotel-peanut-st-ursanne',
    type: 'HOTELS',
    name: 'Peanut Medieval Lodge St-Ursanne',
    coordinates: [7.154783, 47.3655003],
    region: 'Jura',
    description: 'Mittelalter-Setting, eine der schönsten Jura-Altstädte.',
    lastVerified: '2026-04-28',
  },
]
