import type { FastifyInstance } from 'fastify'

export async function matchRouter(server: FastifyInstance) {
  /**
   * WebSocket: /api/match/live
   * El cliente Tauri se conecta acá para recibir/enviar eventos en tiempo real.
   * Flujo: Tauri detecta PREGAME -> envía mapId -> backend responde con recommendations
   */
  server.get('/live', { websocket: true }, (socket) => {
    console.log('🎮 Desktop client conectado')

    socket.on('message', async (rawMessage) => {
      try {
        const message = JSON.parse(rawMessage.toString())

        if (message.type === 'PREGAME_DETECTED') {
          const { mapId } = message.payload
          // TODO: obtener recomendaciones y enviar de vuelta
          socket.send(JSON.stringify({
            type: 'RECOMMENDATIONS_READY',
            payload: { mapId, message: `Recomendaciones para ${mapId} listas` },
          }))
        }
      } catch {
        socket.send(JSON.stringify({ type: 'ERROR', payload: { message: 'Mensaje inválido' } }))
      }
    })

    socket.on('close', () => console.log('🔌 Desktop client desconectado'))
  })
}
