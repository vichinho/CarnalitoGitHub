// ============================================================
// Tipos TypeScript compartidos entre desktop, web y backend
// ============================================================

export type ValorantMap =
  | 'ascent' | 'bind' | 'haven' | 'split' | 'icebox'
  | 'breeze' | 'fracture' | 'pearl' | 'lotus' | 'sunset'
  | 'abyss' | 'corrode'

export type AgentRole = 'Duelista' | 'Iniciador' | 'Controlador' | 'Centinela'
export type AgentTier = 'S' | 'A' | 'B' | 'C'

export interface Agent {
  name: string
  role: AgentRole
  tier: AgentTier
  positions: string[]
  tips: string[]
  synergyWith: string[]
}

export interface MapRecommendations {
  mapId: ValorantMap
  mapName: string
  description: string
  agents: Agent[]
}

export type MatchPhase = 'PREGAME' | 'INGAME' | 'POSTGAME' | 'MENUS'

export interface LiveMatchState {
  phase: MatchPhase
  mapId?: ValorantMap
  selectedAgents: string[]
  myAgent?: string
  isRanked: boolean
}

export type WsEventType =
  | 'PREGAME_DETECTED'
  | 'AGENT_SELECTED'
  | 'MATCH_STARTED'
  | 'MATCH_ENDED'
  | 'RECOMMENDATIONS_READY'
  | 'ERROR'

export interface WsEvent<T = unknown> {
  type: WsEventType
  payload: T
}

export interface PregameDetectedPayload {
  matchId: string
  mapId: ValorantMap
  isRanked: boolean
  selectedAgents: string[]
}

export interface RecommendationsReadyPayload {
  mapId: ValorantMap
  agents: Agent[]
  missingRoles: AgentRole[]
  tip: string
}

export interface PlayerProfile {
  puuid: string
  gameName: string
  tagLine: string
  region: string
}

export interface MatchHistory {
  matchId: string
  mapId: ValorantMap
  agentPlayed: string
  outcome: 'win' | 'loss' | 'draw'
  kills: number
  deaths: number
  assists: number
  isRanked: boolean
  playedAt: string
}
