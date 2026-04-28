import type { Spot } from '../types'

export const bikeparks: Spot[] = [
  {
    id: 'bikepark-valbirse',
    type: 'BIKEPARKS',
    name: 'Bikepark Valbirse',
    coordinates: [7.270902, 47.2301985],
    region: 'Jura',
    description: 'Drei Lines: Anfänger/Mittel/Profi. Mi 14–18, Do 17–20.30, Fr–So 10–18. Cash only.',
    properties: {
      difficulty: 'fortgeschritten',
      hasLift: false,
      cashOnly: true,
    },
    links: [{ label: 'Website', url: 'https://www.bikeparkvalbirse.ch' }],
    lastVerified: '2026-04-28',
  },
  {
    id: 'bikepark-oberried',
    type: 'BIKEPARKS',
    name: 'Swiss Bike Park Oberried',
    coordinates: [7.3673984, 46.8890679],
    region: 'Mittelland',
    description: 'Skills-Area, Pumptrack, Sprung-Pillow, Verleih vor Ort. Täglich 9–18.',
    properties: {
      difficulty: 'einsteiger',
      hasLift: false,
      hasVerleih: true,
    },
    lastVerified: '2026-04-28',
  },
  {
    id: 'bikepark-buelach',
    type: 'BIKEPARKS',
    name: 'Bikepark Bülach',
    coordinates: [8.5314397, 47.5247074],
    region: 'Zürich',
    description: 'Vier kurze Lines, gratis, frei zugänglich.',
    properties: {
      difficulty: 'einsteiger',
      hasLift: false,
    },
    lastVerified: '2026-04-28',
  },
  {
    id: 'bikepark-bellwald',
    type: 'BIKEPARKS',
    name: 'Bike Park Bellwald',
    coordinates: [8.1610818, 46.4276765],
    region: 'Wallis',
    description: 'Klein, top Trails, Saisonstart Mai prüfen.',
    properties: {
      difficulty: 'fortgeschritten',
      hasLift: true,
    },
    lastVerified: '2026-04-28',
  },
]
