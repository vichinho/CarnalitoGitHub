import type { FastifyInstance } from 'fastify'

export async function agentsRouter(server: FastifyInstance) {
  server.get('/', async () => {
    // TODO: obtener agentes desde DB o Riot API
    return { agents: [] }
  })
}
