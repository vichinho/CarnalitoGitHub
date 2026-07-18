import type { FastifyInstance } from 'fastify'

export async function mapsRouter(server: FastifyInstance) {
  server.get('/', async () => ({
    maps: [
      { id: 'ascent', name: 'Ascent', type: 'Standard' },
      { id: 'bind', name: 'Bind', type: 'Standard' },
      { id: 'haven', name: 'Haven', type: 'Three-site' },
      { id: 'split', name: 'Split', type: 'Standard' },
      { id: 'icebox', name: 'Icebox', type: 'Standard' },
      { id: 'breeze', name: 'Breeze', type: 'Standard' },
      { id: 'fracture', name: 'Fracture', type: 'Standard' },
      { id: 'pearl', name: 'Pearl', type: 'Standard' },
      { id: 'lotus', name: 'Lotus', type: 'Three-site' },
      { id: 'sunset', name: 'Sunset', type: 'Standard' },
      { id: 'abyss', name: 'Abyss', type: 'Standard' },
      { id: 'corrode', name: 'Corrode', type: 'Standard' },
    ],
  }))
}
