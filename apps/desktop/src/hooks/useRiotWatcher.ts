import { useEffect, useState } from 'react'
import { listen } from '@tauri-apps/api/event'
import type { LiveMatchState, ValorantMap } from '@carnalito/types'

/**
 * Escucha eventos del proceso Rust de Tauri.
 * Rust monitorea la Riot Local API y emite eventos cuando cambia
 * el estado del juego (MENUS -> PREGAME -> INGAME -> POSTGAME)
 */
export function useRiotWatcher() {
  const [matchState, setMatchState] = useState<LiveMatchState>({
    phase: 'MENUS',
    selectedAgents: [],
    isRanked: false,
  })
  const [isConnected, setIsConnected] = useState(false)

  useEffect(() => {
    const unlistenPregame = listen<{ mapId: ValorantMap; isRanked: boolean }>(
      'riot://pregame-detected',
      (event) => {
        setMatchState({
          phase: 'PREGAME',
          mapId: event.payload.mapId,
          selectedAgents: [],
          isRanked: event.payload.isRanked,
        })
      }
    )

    const unlistenAgentSelected = listen<{ agentName: string; isPlayer: boolean }>(
      'riot://agent-selected',
      (event) => {
        setMatchState((prev) => ({
          ...prev,
          selectedAgents: [...prev.selectedAgents, event.payload.agentName],
          myAgent: event.payload.isPlayer ? event.payload.agentName : prev.myAgent,
        }))
      }
    )

    const unlistenMatchStart = listen('riot://match-started', () => {
      setMatchState((prev) => ({ ...prev, phase: 'INGAME' }))
    })

    const unlistenMenus = listen('riot://back-to-menus', () => {
      setMatchState({ phase: 'MENUS', selectedAgents: [], isRanked: false })
    })

    setIsConnected(true)

    return () => {
      unlistenPregame.then((f) => f())
      unlistenAgentSelected.then((f) => f())
      unlistenMatchStart.then((f) => f())
      unlistenMenus.then((f) => f())
    }
  }, [])

  return { matchState, isConnected }
}
