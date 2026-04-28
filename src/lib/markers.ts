import type { SpotType } from '../types'

const VERMILLION = '#C5382C'
const PAPER = '#F2EEE7'
const INK = '#1A1715'

// Simple 24×24 SVG paths per type (monoline, inside a circle)
const ICON_PATHS: Record<SpotType, string> = {
  TRAILS: `<path d="M4 18 L8 10 L12 14 L16 6 L20 12" stroke="${VERMILLION}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  BIKEPARKS: `<circle cx="8" cy="16" r="3" stroke="${VERMILLION}" stroke-width="1.5" fill="none"/><circle cx="16" cy="16" r="3" stroke="${VERMILLION}" stroke-width="1.5" fill="none"/><path d="M8 13 L11 8 L16 13" stroke="${VERMILLION}" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M11 8 L13 6" stroke="${VERMILLION}" stroke-width="1.5" stroke-linecap="round"/>`,
  PUMPTRACKS: `<path d="M5 14 Q8 8 12 12 Q16 16 19 10" stroke="${VERMILLION}" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="12" cy="12" r="2" fill="${VERMILLION}"/>`,
  VERLEIH: `<rect x="9" y="6" width="6" height="4" rx="1" stroke="${VERMILLION}" stroke-width="1.5" fill="none"/><circle cx="12" cy="16" r="3" stroke="${VERMILLION}" stroke-width="1.5" fill="none"/><line x1="12" y1="10" x2="12" y2="13" stroke="${VERMILLION}" stroke-width="1.5"/>`,
  LADESTATIONEN: `<path d="M13 4 L9 13 H13 L11 20 L15 11 H11 L13 4Z" fill="${VERMILLION}"/>`,
  HOTELS: `<rect x="5" y="10" width="14" height="8" stroke="${VERMILLION}" stroke-width="1.5" fill="none"/><rect x="9" y="13" width="3" height="5" fill="${VERMILLION}"/><path d="M3 18 L21 18" stroke="${VERMILLION}" stroke-width="1.5" stroke-linecap="round"/><path d="M8 10 L8 7 Q12 4 16 7 L16 10" stroke="${VERMILLION}" stroke-width="1.5" fill="none"/>`,
  'BIKE-SHOPS': `<path d="M6 8 L18 8" stroke="${VERMILLION}" stroke-width="2" stroke-linecap="round"/><path d="M8 12 L16 12" stroke="${VERMILLION}" stroke-width="2" stroke-linecap="round"/><path d="M10 16 L14 16" stroke="${VERMILLION}" stroke-width="2" stroke-linecap="round"/>`,
  BEKLEIDUNG: `<path d="M9 4 L6 8 L9 8 L9 18 L15 18 L15 8 L18 8 L15 4 Q12 6 9 4Z" stroke="${VERMILLION}" stroke-width="1.5" fill="none" stroke-linejoin="round"/>`,
}

export function createMarkerElement(type: SpotType): HTMLDivElement {
  const el = document.createElement('div')
  el.style.cssText = `
    width: 32px;
    height: 32px;
    cursor: pointer;
    border-radius: 50%;
    background: ${PAPER};
    border: 1.5px solid ${INK};
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: none;
    transition: transform 0.1s;
  `
  el.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">${ICON_PATHS[type]}</svg>`
  el.addEventListener('mouseenter', () => { el.style.transform = 'scale(1.2)' })
  el.addEventListener('mouseleave', () => { el.style.transform = 'scale(1)' })
  return el
}

export function createClusterElement(count: number): HTMLDivElement {
  const el = document.createElement('div')
  el.style.cssText = `
    width: 36px;
    height: 36px;
    cursor: pointer;
    border-radius: 50%;
    background: ${VERMILLION};
    border: 1.5px solid ${INK};
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'IBM Plex Mono', monospace;
    font-size: 11px;
    font-weight: 500;
    color: ${PAPER};
    box-shadow: none;
  `
  el.textContent = count > 99 ? '99+' : String(count)
  return el
}
