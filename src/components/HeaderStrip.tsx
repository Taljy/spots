import { ALL_SPOTS } from '../data'
import { useFilterStore } from '../store/filterStore'

export function HeaderStrip() {
  const activeTypes = useFilterStore((s) => s.activeTypes)
  const visibleCount = ALL_SPOTS.filter((s) => activeTypes.has(s.type)).length
  const totalLayers = activeTypes.size

  return (
    <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-4 py-3 pointer-events-none">
      <p className="font-display text-2xl uppercase tracking-widest text-ink leading-none">
        Drek Spots
      </p>
      <p className="font-mono text-xs uppercase tracking-widest text-asphalt">
        {visibleCount} Spots · {totalLayers} Layer
      </p>
    </div>
  )
}
