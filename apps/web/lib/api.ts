import type { MapRecommendations, ValorantMap } from '@carnalito/types'

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL ?? 'http://localhost:3001'

export async function getRecommendationsByMap(mapId: ValorantMap): Promise<MapRecommendations> {
  const res = await fetch(`${BACKEND_URL}/api/recommendations/${mapId}`, {
    next: { revalidate: 3600 },
  })
  if (!res.ok) throw new Error(`Error obteniendo recomendaciones para ${mapId}: ${res.status}`)
  return res.json()
}

export async function getAllMaps() {
  const res = await fetch(`${BACKEND_URL}/api/maps`, {
    next: { revalidate: 86400 },
  })
  if (!res.ok) throw new Error('Error obteniendo mapas')
  return res.json()
}
