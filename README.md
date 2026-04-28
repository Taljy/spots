# DREK SPOTS

Private MTB-Karte für Mario, Martina und Family. Alle relevanten Orte in der Schweiz auf einen Blick — Bikeparks, Trails, Verleih, Hotels, Shops.

Designed im DREK Hell-Modus. Soll später als Sub-App von DREK laufen.

---

## Setup

### 1. MapTiler API Key holen

1. Account erstellen auf [cloud.maptiler.com](https://cloud.maptiler.com)
2. Unter **Account → Keys** → neuen Key anlegen (Free tier reicht für privaten Gebrauch)
3. `.env` Datei erstellen:

```bash
cp .env.example .env
# dann VITE_MAPTILER_KEY=deinen_key_eintragen
```

### 2. Starten

```bash
npm install
npm run dev
```

Öffne `http://localhost:5173` — Karte zeigt alle Spots.

### 3. Build

```bash
npm run build
npm run preview
```

---

## Spots hinzufügen

Spots direkt in den TypeScript-Dateien unter `src/data/` bearbeiten:

| Datei | Typ |
|-------|-----|
| `src/data/bikeparks.ts` | Bikeparks |
| `src/data/trails.ts` | Trails |
| `src/data/rentals.ts` | Verleih |
| `src/data/bikeshops.ts` | Bike-Shops |
| `src/data/lodging.ts` | Hotels / Unterkünfte |
| `src/data/pumptracks.ts` | Pumptracks (leer — Mario füllt) |
| `src/data/charging.ts` | Ladestationen (leer — via Open Charge Map v1.1) |
| `src/data/apparel.ts` | Bekleidung (leer — Mario füllt) |

Koordinaten: `[longitude, latitude]` — z.B. `[7.2701, 47.2302]`.
Einfachste Methode: Google Maps → Rechtsklick auf Ort → Koordinaten kopieren → Reihenfolge tauschen (lat, lng → lng, lat).

---

## Datenmodell

```typescript
interface Spot {
  id: string                    // z.B. "bikepark-valbirse"
  type: SpotType                // 'TRAILS' | 'BIKEPARKS' | ...
  name: string
  coordinates: [number, number] // [lng, lat]
  region: string                // z.B. "Jura"
  description: string
  properties?: {
    difficulty?: 'einsteiger' | 'fortgeschritten' | 'profi'
    style?: 'flow' | 'tech' | 'gemischt'
    lengthKm?: number
    elevationM?: number
    hasLift?: boolean
    hasDemoBikes?: boolean
    bikeStorage?: boolean
    brands?: string[]
    cashOnly?: boolean
  }
  links?: Array<{ label: string; url: string }>
  notes?: string
  lastVerified?: string         // 'YYYY-MM-DD'
}
```

---

## Stack

- **Vite + React 18 + TypeScript** — kein Backend, kein Routing
- **Tailwind CSS v4** — DREK Design-Tokens (Paper, Ink, Vermillion, Asphalt, Concrete)
- **MapLibre GL JS** — Karte, HTML-Marker, GeoJSON-Clustering (Zoom < 10)
- **Zustand** — Filter-State (8 Layer-Toggles)
- **shadcn/ui** (hand-rolled für Tailwind v4) — Sheet, Badge, Switch, Button
- **lucide-react** — UI-Icons

---

## Designsystem (DREK Hell-Modus)

| Token | Wert | Verwendung |
|-------|------|------------|
| `paper` | `#F2EEE7` | Hintergrund (70%) |
| `ink` | `#1A1715` | Text, Linien (20%) |
| `vermillion` | `#C5382C` | Akzent, CTA (10%) |
| `asphalt` | `#3C3633` | Sekundär-Text |
| `concrete` | `#BFB8AD` | Borders, Subtle |

Fonts: **Bebas Neue** (Headlines) · **IBM Plex Mono** (Labels, Coords) · **Inter** (Body)

Keine Shadows. Keine Animationen. Hairline Borders. Sharp Corners (max. `rounded-sm`).

### Tailwind v4 + shadcn Hinweis

shadcn/ui wurde nicht via CLI installiert (Konflikte mit Tailwind v4). Stattdessen sind alle Komponenten hand-rolled in `src/components/ui/` — direkt auf `@radix-ui/*` Primitives aufgebaut, mit DREK-Tokens via Tailwind-Klassen.

---

## Roadmap

### v1.1
- [ ] Open Charge Map API → Ladestationen automatisch laden
- [ ] Schwierigkeits-Filter (Slider für Trails/Bikeparks)
- [ ] Custom Map-Style mit DREK-Farben via MapTiler Studio

### v1.2
- [ ] GPX-Track Overlay (Trails)
- [ ] Spot-Suche (Freitext)
- [ ] PWA / Offline-Cache

### v2 (DREK Integration)
- [ ] Als Sub-App in DREK einbinden
- [ ] Shared Auth mit DREK-Account
- [ ] Trip-Planung: mehrere Spots zu einer Tour zusammenfassen
