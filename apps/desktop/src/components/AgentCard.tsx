import React from 'react'
import type { Agent } from '@carnalito/types'

interface AgentCardProps {
  agent: Agent
  isSelected?: boolean
}

const TIER_COLORS: Record<string, string> = {
  S: '#FF4655',
  A: '#FF9F1C',
  B: '#2EC4B6',
  C: '#9B9B9B',
}

const ROLE_ICONS: Record<string, string> = {
  Duelista: '⚔️',
  Iniciador: '🔍',
  Controlador: '💨',
  Centinela: '🛡️',
}

export function AgentCard({ agent, isSelected = false }: AgentCardProps) {
  return (
    <div className={`agent-card ${isSelected ? 'agent-card--selected' : ''}`}>
      <div className="agent-card__header">
        <span className="agent-card__tier" style={{ color: TIER_COLORS[agent.tier] }}>
          {agent.tier}
        </span>
        <span className="agent-card__name">{agent.name}</span>
        <span className="agent-card__role">
          {ROLE_ICONS[agent.role]} {agent.role}
        </span>
      </div>
      <div className="agent-card__positions">
        <strong>Posiciones:</strong>
        <ul>
          {agent.positions.slice(0, 2).map((pos, i) => <li key={i}>{pos}</li>)}
        </ul>
      </div>
      {agent.tips[0] && (
        <div className="agent-card__tip">💡 {agent.tips[0]}</div>
      )}
    </div>
  )
}
