# Carnalito Desktop — Tauri v2 + React

Cliente de escritorio que corre en segundo plano mientras juegas Valorant.

## Prerrequisitos

1. **Rust**:
   ```bash
   curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
   ```

2. **Dependencias WSL/Ubuntu**:
   ```bash
   sudo apt update && sudo apt install libwebkit2gtk-4.1-dev libappindicator3-dev librsvg2-dev patchelf
   ```

3. **Tauri CLI**:
   ```bash
   cargo install tauri-cli --version "^2.0"
   ```

## Estructura

```
desktop/
├── src/                      # React app (UI del overlay)
│   ├── App.tsx
│   ├── components/
│   │   ├── Overlay.tsx       # Ventana overlay principal
│   │   ├── AgentCard.tsx     # Tarjeta de agente recomendado
│   │   └── MapBanner.tsx     # Banner del mapa detectado
│   └── hooks/
│       ├── useRiotWatcher.ts     # Escucha eventos del proceso Rust
│       └── useRecommendations.ts # Obtiene recomendaciones del backend
└── src-tauri/                # Código Rust
    ├── src/
    │   ├── main.rs
    │   └── riot_watcher.rs   # Polling a la Riot Local API
    └── tauri.conf.json
```

## Cómo funciona el Riot Watcher

1. Lee el `lockfile` de Riot Client (puerto y password local)
2. Polling cada 2s a `https://127.0.0.1:{port}/chat/v4/presences`
3. Cuando detecta `sessionLoopState: PREGAME`, obtiene el `mapId`
4. Emite un evento Tauri al frontend React
5. React conecta via WebSocket al backend y recibe recomendaciones
