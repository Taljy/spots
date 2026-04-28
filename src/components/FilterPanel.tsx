import { ALL_TYPES, useFilterStore } from '../store/filterStore'
import { countByType } from '../data'
import { Switch } from './ui/switch'
import { Button } from './ui/button'
import { Separator } from './ui/separator'
import type { SpotType } from '../types'

const LABEL: Record<SpotType, string> = {
  TRAILS: 'Trails',
  BIKEPARKS: 'Bikeparks',
  PUMPTRACKS: 'Pumptracks',
  VERLEIH: 'Verleih',
  LADESTATIONEN: 'Ladestationen',
  HOTELS: 'Hotels',
  'BIKE-SHOPS': 'Bike-Shops',
  BEKLEIDUNG: 'Bekleidung',
}

export function FilterPanel() {
  const { activeTypes, toggleType, enableAll, disableAll } = useFilterStore()
  const allOn = activeTypes.size === ALL_TYPES.length
  const allOff = activeTypes.size === 0

  return (
    <div className="w-[300px] bg-paper border border-concrete flex flex-col">
      {/* Header */}
      <div className="px-4 pt-4 pb-3">
        <p className="font-display text-xl uppercase tracking-wider text-ink leading-none">Layer</p>
      </div>
      <Separator />

      {/* Toggles */}
      <div className="flex flex-col divide-y divide-concrete">
        {ALL_TYPES.map((type) => {
          const count = countByType(type)
          const isOn = activeTypes.has(type)
          return (
            <div
              key={type}
              className="flex items-center justify-between px-4 py-2.5 hover:bg-concrete/20 cursor-pointer"
              onClick={() => toggleType(type)}
            >
              <div className="flex items-center gap-3 min-w-0">
                <Switch
                  checked={isOn}
                  onCheckedChange={() => toggleType(type)}
                  onClick={(e) => e.stopPropagation()}
                />
                <span
                  className="font-mono text-xs uppercase tracking-wider truncate"
                  style={{ color: isOn ? '#1A1715' : '#BFB8AD' }}
                >
                  {LABEL[type]}
                </span>
              </div>
              <span className="font-mono text-xs text-asphalt ml-2 shrink-0">{count}</span>
            </div>
          )
        })}
      </div>

      <Separator />

      {/* Footer buttons */}
      <div className="flex gap-2 p-3">
        <Button
          variant="outline"
          size="sm"
          className="flex-1"
          onClick={enableAll}
          disabled={allOn}
        >
          Alle an
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="flex-1"
          onClick={disableAll}
          disabled={allOff}
        >
          Alle aus
        </Button>
      </div>
    </div>
  )
}
