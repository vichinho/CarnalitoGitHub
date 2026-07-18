import { useEffect, useState } from 'react'
import type { MapRecommendations, ValorantMap } from '@carnalito/types'

const BACKEND_URL = 'http://localhost:3001'

/**
 * Obtiene recomendaciones del backend cuando se detecta un mapa.
 * Fallback automático si el backend no está disponible.
 */
export function useRecommendations(mapId?: ValorantMap, selectedAgents: string[] = []) {
  const [recommendations, setRecommendations] = useState<MapRecommendations | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!mapId) return
    setLoading(true)
    setError(null)

    const endpoint = selectedAgents.length > 0
      ? `${BACKEND_URL}/api/recommendations/${mapId}/smart?selectedAgents=${selectedAgents.join(',')}`
      : `${BACKEND_URL}/api/recommendations/${mapId}`

    fetch(endpoint)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then(setRecommendations)
      .catch((err) => setError(`No se pudo conectar al backend: ${err.message}`))
      .finally(() => setLoading(false))
  }, [mapId, selectedAgents.join(',')])

  return { recommendations, loading, error }
}
