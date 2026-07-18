import Fastify from 'fastify'
import cors from '@fastify/cors'
import websocket from '@fastify/websocket'
import { agentsRouter } from './routes/agents.js'
import { mapsRouter } from './routes/maps.js'
import { matchRouter } from './routes/match.js'
import { recommendationsRouter } from './routes/recommendations.js'

const server = Fastify({ logger: true })

await server.register(cors, {
  origin: ['http://localhost:3000', 'tauri://localhost'],
})

await server.register(websocket)

await server.register(agentsRouter, { prefix: '/api/agents' })
await server.register(mapsRouter, { prefix: '/api/maps' })
await server.register(matchRouter, { prefix: '/api/match' })
await server.register(recommendationsRouter, { prefix: '/api/recommendations' })

server.get('/health', async () => ({ status: 'ok', timestamp: new Date().toISOString() }))

const port = Number(process.env.PORT) || 3001

try {
  await server.listen({ port, host: '0.0.0.0' })
  console.log(`🚀 Carnalito Backend corriendo en http://localhost:${port}`)
} catch (err) {
  server.log.error(err)
  process.exit(1)
}
