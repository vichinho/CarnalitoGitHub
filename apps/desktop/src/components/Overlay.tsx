import React from 'react'
import { useRiotWatcher } from '../hooks/useRiotWatcher'
import { useRecommendations } from '../hooks/useRecommendations'
import { AgentCard } from './AgentCard'
import { MapBanner } from './MapBanner'

export function Overlay() {
  const { matchState, isConnected } = useRiotWatcher()
  const { recommendations, loading, error } = useRecommendations(
    matchState.mapId,
    matchState.selectedAgents
  )

  if (!isConnected) {
    return <div className="overlay-status">⚠️ Conectando con Riot Client...</div>
  }

  if (matchState.phase === 'MENUS') {
    return <div className="overlay-idle">🎯 Carnalito listo — esperando partida</div>
  }

  if (matchState.phase === 'PREGAME') {
    return (
      <div className="overlay-pregame">
        {matchState.mapId && (
          <MapBanner mapId={matchState.mapId} isRanked={matchState.isRanked} />
        )}
        {loading && <div className="overlay-loading">Cargando recomendaciones...</div>}
        {error && <div className="overlay-error">{error}</div>}
        {recommendations && (
          <div className="agent-grid">
            <h3>Mejores picks para {recommendations.mapName}</h3>
            {recommendations.agents.slice(0, 4).map((agent) => (
              <AgentCard
                key={agent.name}
                agent={agent}
                isSelected={matchState.selectedAgents.includes(agent.name.toLowerCase())}
              />
            ))}
          </div>
        )}
      </div>
    )
  }

  if (matchState.phase === 'INGAME') {
    return (
      <div className="overlay-ingame">
        <span>🔫 Partida en curso — ¡suerte carnalito!</span>
        {matchState.myAgent && <span>Jugando como: {matchState.myAgent}</span>}
      </div>
    )
  }

  return null
}
