//! Lectura del Riot Client lockfile
//! Path en Windows: %LOCALAPPDATA%\Riot Games\Riot Client\Config\lockfile
//! Formato: name:pid:port:password:protocol

use anyhow::{anyhow, Result};
use std::env;
use std::fs;
use std::path::PathBuf;

#[derive(Debug, Clone)]
pub struct LockfileData {
    pub port: u16,
    pub password: String,
}

/// Obtiene el path del lockfile según el OS
pub fn get_lockfile_path() -> Result<PathBuf> {
    #[cfg(target_os = "windows")]
    {
        let local_app_data = env::var("LOCALAPPDATA")
            .map_err(|_| anyhow!("No se encontró LOCALAPPDATA"))?;
        Ok(PathBuf::from(local_app_data)
            .join("Riot Games")
            .join("Riot Client")
            .join("Config")
            .join("lockfile"))
    }

    #[cfg(not(target_os = "windows"))]
    {
        // Fallback para desarrollo en Linux/Mac (Valorant solo corre en Windows)
        Err(anyhow!("Valorant solo está disponible en Windows"))
    }
}

/// Lee y parsea el lockfile de Riot Client
/// Retorna None si el archivo no existe (juego cerrado)
pub fn read_lockfile() -> Result<Option<LockfileData>> {
    let path = get_lockfile_path()?;

    if !path.exists() {
        return Ok(None); // Riot Client no está corriendo
    }

    let content = fs::read_to_string(&path)
        .map_err(|e| anyhow!("Error leyendo lockfile: {}", e))?;

    // Formato: name:pid:port:password:protocol
    let parts: Vec<&str> = content.trim().split(':').collect();
    if parts.len() < 5 {
        return Err(anyhow!("Lockfile con formato inesperado: {}", content));
    }

    let port = parts[2]
        .parse::<u16>()
        .map_err(|_| anyhow!("Puerto inválido en lockfile"))?;

    Ok(Some(LockfileData {
        port,
        password: parts[3].to_string(),
    }))
}
