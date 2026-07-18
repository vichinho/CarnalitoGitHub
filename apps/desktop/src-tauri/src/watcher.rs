//! Motor de polling que monitorea la Riot Local API
//! y emite eventos Tauri cuando cambia el estado del juego.
//!
//! Estados posibles:
//!   MENUS -> PREGAME -> INGAME -> MENUS (ciclo)
//!
//! Eventos emitidos:
//!   riot://pregame-detected   { mapId: string, isRanked: bool }
//!   riot://agent-selected     { agentName: string, isPlayer: bool }
//!   riot://match-started      {}
//!   riot://back-to-menus      {}

use std::time::Duration;
use anyhow::Result;
use serde::Serialize;
use tauri::{AppHandle, Emitter};
use tokio::time::sleep;

use crate::lockfile::read_lockfile;
use crate::riot_api::{
    decode_presence_private, parse_map_id, RiotLocalClient, SessionPhase,
};

// ── Payloads de eventos ────────────────────────────────────────────────────────

#[derive(Serialize, Clone)]
#[serde(rename_all = "camelCase")]
pub struct PregamePayload {
    pub map_id: String,
    pub is_ranked: bool,
}

#[derive(Serialize, Clone)]
#[serde(rename_all = "camelCase")]
pub struct AgentSelectedPayload {
    pub agent_name: String,
    pub is_player: bool,
    pub character_id: String,
}

// ── Estado interno del watcher ────────────────────────────────────────────────

#[derive(Debug, PartialEq, Clone)]
enum WatcherPhase {
    Menus,
    Pregame { map_id: String, match_id: String },
    Ingame,
}

// ── Loop principal ─────────────────────────────────────────────────────────────

/// Inicia el loop de polling en un task de Tokio.
/// Polling cada 2 segundos para no impactar performance del juego.
pub async fn start_watcher_loop(app: AppHandle) {
    let mut current_phase = WatcherPhase::Menus;
    let mut known_agents: Vec<String> = Vec::new();

    log::info!("[Carnalito] Watcher iniciado. Esperando Valorant...");

    loop {
        sleep(Duration::from_millis(2000)).await;

        match tick(&app, &mut current_phase, &mut known_agents).await {
            Ok(_) => {}
            Err(e) => {
                // Error silencioso — puede ser que Riot Client esté cerrado
                log::debug!("[Carnalito] Tick error (normal si el juego está cerrado): {}", e);

                // Si había una partida activa y perdemos conexión, volver a menús
                if current_phase != WatcherPhase::Menus {
                    current_phase = WatcherPhase::Menus;
                    known_agents.clear();
                    let _ = app.emit("riot://back-to-menus", ());
                    log::info!("[Carnalito] Conexión perdida -> volviendo a MENUS");
                }
            }
        }
    }
}

async fn tick(
    app: &AppHandle,
    current_phase: &mut WatcherPhase,
    known_agents: &mut Vec<String>,
) -> Result<()> {
    // 1. Verificar que el lockfile existe (Riot Client corriendo)
    let lockfile = match read_lockfile()? {
        Some(l) => l,
        None => {
            // Riot Client cerrado
            if *current_phase != WatcherPhase::Menus {
                *current_phase = WatcherPhase::Menus;
                known_agents.clear();
                app.emit("riot://back-to-menus", ())?;
            }
            return Ok(());
        }
    };

    // 2. Crear cliente y obtener estado actual
    let client = RiotLocalClient::new(&lockfile)?;
    let puuid = client.get_local_puuid().await?;
    let presences = client.get_presences().await?;

    // Buscar presencia del jugador local
    let local_presence = presences
        .presences
        .iter()
        .find(|p| p.puuid == puuid);

    let session_state = local_presence
        .and_then(|p| p.private.as_deref())
        .and_then(decode_presence_private)
        .map(|priv_data| priv_data.session_loop_state)
        .unwrap_or(SessionPhase::Menus);

    // 3. Detectar transiciones de estado
    match (&session_state, &*current_phase) {
        // MENUS -> PREGAME
        (SessionPhase::Pregame, WatcherPhase::Menus) => {
            log::info!("[Carnalito] Transición detectada: MENUS -> PREGAME");

            // Obtener match ID y datos de pre-partida
            match client.get_pregame_player(&puuid).await {
                Ok(match_id) => {
                    match client.get_pregame_match(&match_id).await {
                        Ok(match_data) => {
                            let map_id = parse_map_id(&match_data.map_id);
                            let is_ranked = match_data.game_config.is_ranked;

                            log::info!("[Carnalito] Pre-partida detectada! Mapa: {} | Ranked: {}", map_id, is_ranked);

                            app.emit(
                                "riot://pregame-detected",
                                PregamePayload {
                                    map_id: map_id.clone(),
                                    is_ranked,
                                },
                            )?;

                            *current_phase = WatcherPhase::Pregame { map_id, match_id };
                            known_agents.clear();
                        }
                        Err(e) => log::warn!("[Carnalito] No se pudo obtener match data: {}", e),
                    }
                }
                Err(e) => log::debug!("[Carnalito] Aún no hay match ID: {}", e),
            }
        }

        // Dentro de PREGAME: detectar agentes seleccionados
        (SessionPhase::Pregame, WatcherPhase::Pregame { match_id, .. }) => {
            match client.get_pregame_match(match_id).await {
                Ok(match_data) => {
                    for player in &match_data.ally_team.players {
                        if !player.character_id.is_empty()
                            && !known_agents.contains(&player.character_id)
                        {
                            known_agents.push(player.character_id.clone());
                            let is_player = player.subject == puuid;

                            log::info!(
                                "[Carnalito] Agente seleccionado: {} (es el jugador local: {})",
                                player.character_id, is_player
                            );

                            app.emit(
                                "riot://agent-selected",
                                AgentSelectedPayload {
                                    // El nombre se resuelve en el frontend usando la Valorant API pública
                                    agent_name: player.character_id.clone(),
                                    is_player,
                                    character_id: player.character_id.clone(),
                                },
                            )?;
                        }
                    }
                }
                Err(e) => log::debug!("[Carnalito] Error obteniendo agentes: {}", e),
            }
        }

        // PREGAME -> INGAME
        (SessionPhase::Ingame, WatcherPhase::Pregame { .. }) => {
            log::info!("[Carnalito] Transición detectada: PREGAME -> INGAME");
            app.emit("riot://match-started", ())?;
            *current_phase = WatcherPhase::Ingame;
        }

        // INGAME -> MENUS (partida terminó)
        (SessionPhase::Menus, WatcherPhase::Ingame)
        | (SessionPhase::Menus, WatcherPhase::Pregame { .. }) => {
            log::info!("[Carnalito] Transición detectada: partida terminó -> MENUS");
            app.emit("riot://back-to-menus", ())?;
            *current_phase = WatcherPhase::Menus;
            known_agents.clear();
        }

        // Sin cambio relevante
        _ => {}
    }

    Ok(())
}
