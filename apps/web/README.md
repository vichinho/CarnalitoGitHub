# Carnalito Web — Next.js 15 Dashboard

Dashboard web con estadísticas del jugador, historial de partidas y tier lists.

## Setup

```bash
cd apps/web
pnpm install
pnpm dev
# http://localhost:3000
```

## Estructura

```
web/
├── app/
│   ├── page.tsx              # Landing / búsqueda de jugador
│   ├── player/[name]/
│   │   └── page.tsx          # Perfil del jugador
│   ├── tier-list/
│   │   └── page.tsx          # Tier list por mapa
│   └── layout.tsx
├── components/
│   ├── PlayerSearch.tsx
│   ├── MatchHistory.tsx
│   ├── AgentTierList.tsx
│   └── MapSelector.tsx
└── lib/
    └── api.ts                # Cliente HTTP para el backend
```
