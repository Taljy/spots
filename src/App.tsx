import { useState } from 'react'
import { Map } from './components/Map'
import { FilterPanel } from './components/FilterPanel'
import { SpotDetail } from './components/SpotDetail'
import { HeaderStrip } from './components/HeaderStrip'
import { SlidersHorizontal } from 'lucide-react'
import { Button } from './components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from './components/ui/sheet'

export default function App() {
  const [filterSheetOpen, setFilterSheetOpen] = useState(false)

  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Fullscreen map */}
      <Map />

      {/* Header strip */}
      <div className="absolute top-0 left-0 right-0 z-20 bg-paper/90 border-b border-concrete">
        <HeaderStrip />
      </div>

      {/* Desktop: fixed filter panel top-left below header */}
      <div className="hidden md:flex absolute left-4 top-14 z-10 shadow-none">
        <FilterPanel />
      </div>

      {/* Mobile: FAB button bottom-right */}
      <div className="md:hidden absolute bottom-6 right-4 z-20">
        <Button
          onClick={() => setFilterSheetOpen(true)}
          className="h-12 w-12 bg-ink text-paper hover:bg-asphalt"
          size="icon"
          aria-label="Filter öffnen"
        >
          <SlidersHorizontal className="h-5 w-5" />
        </Button>
      </div>

      {/* Mobile: filter sheet from bottom */}
      <Sheet open={filterSheetOpen} onOpenChange={setFilterSheetOpen}>
        <SheetContent side="bottom" className="md:hidden p-0">
          <SheetHeader className="px-4 pt-4 pb-2">
            <SheetTitle className="font-display text-xl uppercase">Layer</SheetTitle>
          </SheetHeader>
          <FilterPanel />
        </SheetContent>
      </Sheet>

      {/* Spot detail sheet */}
      <SpotDetail />
    </div>
  )
}
