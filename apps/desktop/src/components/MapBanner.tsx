import React from 'react'
import type { ValorantMap } from '@carnalito/types'

const MAP_NAMES: Record<string, string> = {
  ascent: 'Ascent', bind: 'Bind', haven: 'Haven', split: 'Split',
  icebox: 'Icebox', breeze: 'Breeze', fracture: 'Fracture', pearl: 'Pearl',
  lotus: 'Lotus', sunset: 'Sunset', abyss: 'Abyss', corrode: 'Corrode',
}

export function MapBanner({ mapId, isRanked }: { mapId: ValorantMap; isRanked: boolean }) {
  return (
    <div className="map-banner">
      <span className="map-banner__label">Mapa detectado</span>
      <h2 className="map-banner__name">{MAP_NAMES[mapId] ?? mapId}</h2>
      <span className={`map-banner__mode ${isRanked ? 'map-banner__mode--ranked' : ''}`}>
        {isRanked ? '🏆 Competitivo' : '🎮 No Rankeada'}
      </span>
    </div>
  )
}
