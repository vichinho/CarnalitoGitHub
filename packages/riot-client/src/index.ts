/**
 * @carnalito/riot-client
 * SDK para la Riot Local API (corre mientras Valorant está abierto)
 * Referencia: https://github.com/techchrism/valorant-api-docs
 *
 * IMPORTANTE: El certificado SSL es auto-firmado por Riot.
 * En el cliente Tauri (Rust), se debe deshabilitar la verificación SSL para localhost.
 */

export interface RiotLockfileData {
  name: string
  pid: number
  port: number
  password: string
  protocol: string
}

export interface PresencePrivateData {
  sessionLoopState: 'MENUS' | 'PREGAME' | 'INGAME'
  partyId: string
  matchMap?: string
  isRanked?: boolean
}

export interface PregameMatchData {
  ID: string
  MapID: string  // Ej: "/Game/Maps/Ascent/Ascent"
  IsRanked: boolean
  AllyTeam: {
    TeamID: string
    Players: Array<{
      Subject: string
      CharacterID: string
      CharacterSelectionState: string
    }>
  }
  GameConfig: {
    IsRanked: boolean
    MapSelectionRule: string
  }
}

/**
 * Extrae el ID de mapa limpio desde el path completo de Riot
 * Ej: "/Game/Maps/Ascent/Ascent" -> "ascent"
 */
export function parseMapId(riotMapPath: string): string {
  const parts = riotMapPath.split('/')
  return parts[parts.length - 1].toLowerCase()
}

/**
 * Construye headers de autenticación para la API local
 * El password se obtiene del lockfile de Riot Client
 */
export function buildLocalAuthHeaders(password: string): Record<string, string> {
  const credentials = Buffer.from(`riot:${password}`).toString('base64')
  return {
    Authorization: `Basic ${credentials}`,
    'Content-Type': 'application/json',
  }
}

/**
 * Mapeo de IDs de Riot a nombres de display
 */
export const RIOT_MAP_NAMES: Record<string, string> = {
  ascent: 'Ascent',
  bind: 'Bind',
  haven: 'Haven',
  split: 'Split',
  icebox: 'Icebox',
  breeze: 'Breeze',
  fracture: 'Fracture',
  pearl: 'Pearl',
  lotus: 'Lotus',
  sunset: 'Sunset',
  abyss: 'Abyss',
  corrode: 'Corrode',
  range: 'The Range',
}

/**
 * Lockfile path por OS
 * Windows: %LOCALAPPDATA%\Riot Games\Riot Client\Config\lockfile
 * La implementación real de lectura se hace en Rust (Tauri) o Node.js
 */
export const LOCKFILE_PATHS = {
  windows: '%LOCALAPPDATA%/Riot Games/Riot Client/Config/lockfile',
} as const
