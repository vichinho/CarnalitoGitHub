# 🎯 Carnalito — Valorant Companion App

> Tu asistente en tiempo real para Valorant. Te recomienda los mejores agentes por mapa, posiciones y composiciones de equipo justo cuando entras a la fase de selección.

---

## 🏗️ Arquitectura del Proyecto

```
carnalito/
├── apps/
│   ├── desktop/          # Tauri v2 + React (overlay desktop)
│   ├── web/              # Next.js 15 (dashboard web)
│   └── backend/          # Node.js + Fastify (API)
├── packages/
│   ├── types/            # Tipos TypeScript compartidos
│   ├── riot-client/      # SDK para Riot Local API
│   └── agent-data/       # Data de agentes, mapas y recomendaciones
├── docker-compose.yml
├── package.json          # Monorepo raíz (pnpm workspaces)
└── turbo.json            # Turborepo config
```

---

## 🚀 Stack Tecnológico

| Capa | Tecnología | Razón |
|------|-----------|-------|
| Desktop overlay | **Tauri v2** | Liviano, casi nulo impacto en FPS |
| UI del overlay | **React + TypeScript** | Mismo stack del dashboard |
| Backend API | **Node.js + Fastify** | Rápido, ideal para APIs async con Riot |
| Base de datos | **PostgreSQL + Drizzle ORM** | Type-safe, flexible |
| Dashboard web | **Next.js 15** | SSR + App Router |
| Monorepo | **pnpm + Turborepo** | Compartir tipos entre apps |
| Deploy web | **Vercel** | Gratis para MVP |
| Deploy backend | **Fly.io / AWS EC2** | Docker ready |

---

## 🎮 Cómo Funciona

1. **Carnalito Desktop** corre en segundo plano mientras juegas
2. Detecta cuándo entraste a **pre-partida** via la Riot Local API (`localhost:54779`)
3. Obtiene el **mapa asignado** antes de que empiece la selección de agentes
4. Consulta al backend y muestra en el **overlay** las mejores picks con justificaciones
5. Actualiza en tiempo real si tus compañeros seleccionan agentes (detecta roles faltantes)

---

## 📦 Instalación y Desarrollo

### Requisitos
- Node.js 20+
- pnpm 9+
- Rust (para Tauri)
- PostgreSQL 15+

### Setup

```bash
# Clonar e instalar dependencias
git clone https://github.com/vichinho/CarnalitoGitHub.git
cd CarnalitoGitHub
pnpm install

# Variables de entorno
cp apps/backend/.env.example apps/backend/.env

# Iniciar DB y Redis con Docker
docker-compose up -d postgres redis

# Iniciar todos los servicios en desarrollo
pnpm dev
```

### Comandos individuales

```bash
pnpm dev:web        # Next.js dashboard en localhost:3000
pnpm dev:backend    # Fastify API en localhost:3001
pnpm dev:desktop    # Tauri overlay en desarrollo
```

---

## 🗺️ Roadmap

- [ ] **Fase 1** — Riot Local API client: detectar pre-partida y mapa
- [ ] **Fase 2** — Backend: API de recomendaciones por mapa
- [ ] **Fase 3** — Overlay básico: mostrar tier list del mapa detectado
- [ ] **Fase 4** — Dashboard web: historial, stats, win rates
- [ ] **Fase 5** — IA personalizada: recomendar según tu propio historial
- [ ] **Fase 6** — Overwolf migration para distribución masiva

---

## 📡 Riot API Endpoints Utilizados

### Local API (en tiempo real, mientras juegas)
- `GET https://127.0.0.1:2999/liveclientdata/allgamedata` — Estado del juego en vivo
- `GET https://localhost:54779/chat/v4/presences` — Estado del jugador
- `GET https://glz-{region}-1.api.riotgames.com/pregame/v1/players/{puuid}` — Pre-partida match ID
- `GET https://glz-{region}-1.api.riotgames.com/pregame/v1/matches/{matchId}` — Mapa asignado

### Riot Official API (historial post-game)
- `GET /val/match/v1/matchlists/by-puuid/{puuid}` — Historial de partidas
- `GET /val/match/v1/matches/{matchId}` — Detalle de partida

---

## 🤝 Contribuir

1. Fork del repo
2. Crea tu branch: `git checkout -b feature/mi-feature`
3. Commit: `git commit -m 'feat: descripción'`
4. Push y abre un Pull Request

---

## 📄 Licencia

MIT
