import type { FastifyInstance } from 'fastify'
import { agentRecommendationsByMap } from '../data/agent-recommendations.js'

export async function recommendationsRouter(server: FastifyInstance) {
  // GET /api/recommendations/:mapId
  server.get<{ Params: { mapId: string } }>('/:mapId', async (request, reply) => {
    const { mapId } = request.params
    const recommendations = agentRecommendationsByMap[mapId.toLowerCase()]

    if (!recommendations) {
      return reply.status(404).send({ error: `No se encontraron recomendaciones para: ${mapId}` })
    }

    return { mapId, recommendations, updatedAt: new Date().toISOString() }
  })

  // GET /api/recommendations/:mapId/smart?selectedAgents=jett,sova
  // Recomendaciones inteligentes considerando agentes ya seleccionados por el equipo
  server.get<{
    Params: { mapId: string }
    Querystring: { selectedAgents?: string }
  }>('/:mapId/smart', async (request, reply) => {
    const { mapId } = request.params
    const { selectedAgents } = request.query
    const recommendations = agentRecommendationsByMap[mapId.toLowerCase()]

    if (!recommendations) {
      return reply.status(404).send({ error: `Mapa no encontrado: ${mapId}` })
    }

    const alreadyPicked = selectedAgents ? selectedAgents.split(',') : []
    const availableAgents = recommendations.agents.filter(
      (a) => !alreadyPicked.includes(a.name.toLowerCase())
    )
    const pickedRoles = alreadyPicked
      .map((name) => recommendations.agents.find((a) => a.name.toLowerCase() === name)?.role)
      .filter(Boolean)
    const missingRoles = getMissingRoles(pickedRoles as string[])

    return {
      mapId,
      availableAgents,
      missingRoles,
      tip: missingRoles.length > 0
        ? `A tu equipo le falta: ${missingRoles.join(', ')}`
        : 'Tu composición de roles está balanceada ✅',
    }
  })
}

function getMissingRoles(picked: string[]): string[] {
  return ['Duelista', 'Iniciador', 'Controlador', 'Centinela'].filter(
    (role) => !picked.includes(role)
  )
}
