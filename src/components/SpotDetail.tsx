import { useFilterStore } from '../store/filterStore'
import { findSpotById } from '../data'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from './ui/sheet'
import { Badge } from './ui/badge'
import { ScrollArea } from './ui/scroll-area'
import { Separator } from './ui/separator'
import { ExternalLink } from 'lucide-react'
import type { SpotType } from '../types'

const TYPE_LABEL: Record<SpotType, string> = {
  TRAILS: 'Trail',
  BIKEPARKS: 'Bikepark',
  PUMPTRACKS: 'Pumptrack',
  VERLEIH: 'Verleih',
  LADESTATIONEN: 'Ladestation',
  HOTELS: 'Hotel',
  'BIKE-SHOPS': 'Bike-Shop',
  BEKLEIDUNG: 'Bekleidung',
}

function formatCoords(coords: [number, number]): string {
  const [lng, lat] = coords
  return `${lat.toFixed(5)}, ${lng.toFixed(5)}`
}

export function SpotDetail() {
  const { selectedSpotId, selectSpot } = useFilterStore()
  const spot = selectedSpotId ? findSpotById(selectedSpotId) : null

  const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 768

  return (
    <Sheet open={!!spot} onOpenChange={(open) => { if (!open) selectSpot(null) }}>
      <SheetContent side={isDesktop ? 'right' : 'bottom'} className="flex flex-col p-0">
        {spot && (
          <ScrollArea className="flex-1">
            <div className="flex flex-col">
              <SheetHeader className="pb-4">
                {/* Eyebrow */}
                <p className="font-mono text-xs uppercase tracking-widest text-vermillion">
                  {TYPE_LABEL[spot.type]}
                </p>

                {/* Name */}
                <SheetTitle>{spot.name}</SheetTitle>

                {/* Coordinates */}
                <p className="font-mono text-xs text-asphalt">{formatCoords(spot.coordinates)}</p>

                {/* Region */}
                <div className="flex items-center gap-2 pt-1">
                  <Badge variant="outline">{spot.region}</Badge>
                  {spot.properties?.difficulty && (
                    <Badge
                      className={
                        spot.properties.difficulty === 'fortgeschritten'
                          ? 'bg-vermillion text-paper'
                          : spot.properties.difficulty === 'profi'
                            ? 'bg-ink text-paper'
                            : 'bg-concrete text-ink'
                      }
                    >
                      {spot.properties.difficulty}
                    </Badge>
                  )}
                </div>
              </SheetHeader>

              <Separator />

              {/* Description */}
              {spot.description && (
                <div className="px-5 py-4">
                  <p className="text-sm text-ink leading-relaxed">{spot.description}</p>
                </div>
              )}

              {/* Properties */}
              {spot.properties && (
                <>
                  <Separator />
                  <dl className="px-5 py-4 grid grid-cols-2 gap-x-4 gap-y-3">
                    {spot.properties.style && (
                      <Prop label="Style" value={spot.properties.style} />
                    )}
                    {spot.properties.lengthKm && (
                      <Prop label="Länge" value={`${spot.properties.lengthKm} km`} />
                    )}
                    {spot.properties.elevationM && (
                      <Prop label="Höhenm." value={`${spot.properties.elevationM} m`} />
                    )}
                    {spot.properties.hasLift !== undefined && (
                      <Prop label="Lift" value={spot.properties.hasLift ? 'Ja' : 'Nein'} />
                    )}
                    {spot.properties.hasDemoBikes !== undefined && spot.properties.hasDemoBikes && (
                      <Prop label="Demo-Bikes" value="Ja" />
                    )}
                    {spot.properties.bikeStorage !== undefined && spot.properties.bikeStorage && (
                      <Prop label="Bike-Storage" value="Ja" />
                    )}
                    {spot.properties.brands && spot.properties.brands.length > 0 && (
                      <Prop label="Brands" value={spot.properties.brands.join(', ')} />
                    )}
                    {spot.properties.openingHours && (
                      <Prop label="Öffnungszeiten" value={spot.properties.openingHours} />
                    )}
                    {spot.properties.cashOnly && (
                      <Prop label="Bezahlung" value="Cash only" />
                    )}
                  </dl>
                </>
              )}

              {/* Notes */}
              {spot.notes && (
                <>
                  <Separator />
                  <div className="px-5 py-4">
                    <p className="text-sm text-asphalt italic leading-relaxed">{spot.notes}</p>
                  </div>
                </>
              )}

              {/* Links */}
              {spot.links && spot.links.length > 0 && (
                <>
                  <Separator />
                  <div className="px-5 py-4 flex flex-col gap-2">
                    {spot.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-vermillion hover:underline"
                      >
                        <ExternalLink className="h-3 w-3" />
                        {link.label}
                      </a>
                    ))}
                  </div>
                </>
              )}

              {/* Footer */}
              {spot.lastVerified && (
                <>
                  <Separator />
                  <div className="px-5 py-3">
                    <p className="font-mono text-xs text-concrete uppercase tracking-wider">
                      Last verified: {spot.lastVerified}
                    </p>
                  </div>
                </>
              )}
            </div>
          </ScrollArea>
        )}
      </SheetContent>
    </Sheet>
  )
}

function Prop({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-mono text-xs uppercase tracking-wider text-concrete mb-0.5">{label}</dt>
      <dd className="text-sm text-ink">{value}</dd>
    </div>
  )
}
