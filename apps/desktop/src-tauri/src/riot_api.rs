//! Cliente HTTP para la Riot Local API
//! Referencia: https://github.com/techchrism/valorant-api-docs
//!
//! NOTA: Riot usa un certificado SSL auto-firmado en localhost.
//! Se deshabilita la verificación SSL solo para estas llamadas locales.

use anyhow::Result;
use base64::{engine::general_purpose, Engine as _};
use reqwest::Client;
use serde::Deserialize;

use crate::lockfile::LockfileData;

// ── Estructuras de respuesta de la API ────────────────────────────────────────

#[derive(Debug, Deserialize, Clone, PartialEq)]
#[serde(rename_all = "SCREAMING_SNAKE_CASE")]
pub enum SessionPhase {
    Menus,
    Pregame,
    Ingame,
    #[serde(other)]
    Unknown,
}

#[derive(Debug, Deserialize)]
pub struct PresencePrivate {
    #[serde(rename = "sessionLoopState")]
    pub session_loop_state: SessionPhase,
    #[serde(rename = "matchMap", default)]
    pub match_map: Option<String>,
    #[serde(rename = "isRanked", default)]
    pub is_ranked: bool,
}

#[derive(Debug, Deserialize)]
pub struct Presence {
    pub puuid: String,
    pub private: Option<String>, // Base64-encoded JSON
}

#[derive(Debug, Deserialize)]
pub struct PresencesResponse {
    pub presences: Vec<Presence>,
}

#[derive(Debug, Deserialize)]
pub struct PregamePlayer {
    #[serde(rename = "Subject")]
    pub subject: String,
    #[serde(rename = "CharacterID", default)]
    pub character_id: String,
    #[serde(rename = "CharacterSelectionState", default)]
    pub selection_state: String,
}

#[derive(Debug, Deserialize)]
pub struct PregameTeam {
    #[serde(rename = "Players")]
    pub players: Vec<PregamePlayer>,
}

#[derive(Debug, Deserialize)]
pub struct PregameMatchData {
    #[serde(rename = "ID")]
    pub id: String,
    #[serde(rename = "MapID")]
    pub map_id: String, // "/Game/Maps/Ascent/Ascent"
    #[serde(rename = "AllyTeam")]
    pub ally_team: PregameTeam,
    #[serde(rename = "GameConfig")]
    pub game_config: GameConfig,
}

#[derive(Debug, Deserialize)]
pub struct GameConfig {
    #[serde(rename = "IsRanked")]
    pub is_ranked: bool,
}

// ── Cliente ───────────────────────────────────────────────────────────────────

pub struct RiotLocalClient {
    client: Client,
    port: u16,
    auth_header: String,
}

impl RiotLocalClient {
    pub fn new(lockfile: &LockfileData) -> Result<Self> {
        // Deshabilitar verificación SSL solo para localhost (cert auto-firmado de Riot)
        let client = Client::builder()
            .danger_accept_invalid_certs(true)
            .build()?;

        let credentials = general_purpose::STANDARD
            .encode(format!("riot:{}", lockfile.password));
        let auth_header = format!("Basic {}", credentials);

        Ok(Self {
            client,
            port: lockfile.port,
            auth_header,
        })
    }

    fn base_url(&self) -> String {
        format!("https://127.0.0.1:{}", self.port)
    }

    /// Obtiene las presencias del jugador local para detectar el estado de sesión
    pub async fn get_presences(&self) -> Result<PresencesResponse> {
        let url = format!("{}/chat/v4/presences", self.base_url());
        let response = self
            .client
            .get(&url)
            .header("Authorization", &self.auth_header)
            .send()
            .await?
            .json::<PresencesResponse>()
            .await?;
        Ok(response)
    }

    /// Obtiene la data del match en pre-partida
    pub async fn get_pregame_match(&self, match_id: &str) -> Result<PregameMatchData> {
        let url = format!("{}/pregame/v1/matches/{}", self.base_url(), match_id);
        let response = self
            .client
            .get(&url)
            .header("Authorization", &self.auth_header)
            .send()
            .await?
            .json::<PregameMatchData>()
            .await?;
        Ok(response)
    }

    /// Obtiene el match ID de pre-partida para el jugador local
    pub async fn get_pregame_player(&self, puuid: &str) -> Result<String> {
        #[derive(Deserialize)]
        struct PregamePlayerResponse {
            #[serde(rename = "MatchID")]
            match_id: String,
        }

        let url = format!("{}/pregame/v1/players/{}", self.base_url(), puuid);
        let response = self
            .client
            .get(&url)
            .header("Authorization", &self.auth_header)
            .send()
            .await?
            .json::<PregamePlayerResponse>()
            .await?;
        Ok(response.match_id)
    }

    /// Obtiene el PUUID del jugador local
    pub async fn get_local_puuid(&self) -> Result<String> {
        #[derive(Deserialize)]
        struct SessionResponse {
            puuid: String,
        }

        let url = format!("{}/chat/v1/session", self.base_url());
        let response = self
            .client
            .get(&url)
            .header("Authorization", &self.auth_header)
            .send()
            .await?
            .json::<SessionResponse>()
            .await?;
        Ok(response.puuid)
    }
}

/// Parsea el MapID de Riot al formato corto en minúsculas
/// Ej: "/Game/Maps/Ascent/Ascent" -> "ascent"
pub fn parse_map_id(riot_map_path: &str) -> String {
    riot_map_path
        .split('/')
        .last()
        .unwrap_or("unknown")
        .to_lowercase()
}

/// Decodifica el campo `private` de presencias (viene en Base64+JSON)
pub fn decode_presence_private(encoded: &str) -> Option<PresencePrivate> {
    let bytes = general_purpose::STANDARD.decode(encoded).ok()?;
    let json_str = String::from_utf8(bytes).ok()?;
    serde_json::from_str(&json_str).ok()
}
