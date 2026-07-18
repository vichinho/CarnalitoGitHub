import { useRiotWatcher } from './hooks/useRiotWatcher'
import { useRecommendations } from './hooks/useRecommendations'
import { Overlay } from './components/Overlay'

/**
 * App principal del overlay de Carnalito.
 * - useRiotWatcher: escucha eventos del proceso Rust (Tauri) que monitorea la Riot Local API
 * - useRecommendations: llama al backend para obtener recomendaciones según el mapa detectado
 * - Overlay: renderiza la UI flotante sobre el juego
 */
export default function App() {
  const { matchState, isConnected } = useRiotWatcher()
  const { recommendations, isLoading } = useRecommendations(matchState)

  // No renderizar nada mientras estamos en el menú principal
  // El overlay solo aparece en PREGAME e INGAME
  if (matchState.phase === 'MENUS') {
    return (
      <div className="app-idle">
        <div className="idle-dot" title="Carnalito activo — esperando partida" />
      </div>
    )
  }

  return (
    <Overlay
      matchState={matchState}
      recommendations={recommendations}
      isLoading={isLoading}
      isConnected={isConnected}
    />
  )
}
