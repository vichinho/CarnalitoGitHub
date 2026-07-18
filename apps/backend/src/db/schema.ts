import { pgTable, serial, text, timestamp, integer, real } from 'drizzle-orm/pg-core'

export const players = pgTable('players', {
  id: serial('id').primaryKey(),
  puuid: text('puuid').notNull().unique(),
  gameName: text('game_name').notNull(),
  tagLine: text('tag_line').notNull(),
  region: text('region').notNull().default('na'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
})

export const matches = pgTable('matches', {
  id: serial('id').primaryKey(),
  matchId: text('match_id').notNull().unique(),
  playerId: integer('player_id').references(() => players.id),
  mapId: text('map_id').notNull(),
  agentPlayed: text('agent_played').notNull(),
  outcome: text('outcome').notNull(), // 'win' | 'loss' | 'draw'
  kills: integer('kills').notNull().default(0),
  deaths: integer('deaths').notNull().default(0),
  assists: integer('assists').notNull().default(0),
  score: integer('score').notNull().default(0),
  isRanked: integer('is_ranked').notNull().default(0),
  playedAt: timestamp('played_at').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
})

export const playerAgentStats = pgTable('player_agent_stats', {
  id: serial('id').primaryKey(),
  playerId: integer('player_id').references(() => players.id),
  agentName: text('agent_name').notNull(),
  mapId: text('map_id').notNull(),
  gamesPlayed: integer('games_played').notNull().default(0),
  wins: integer('wins').notNull().default(0),
  winRate: real('win_rate').notNull().default(0),
  avgKills: real('avg_kills').notNull().default(0),
  avgDeaths: real('avg_deaths').notNull().default(0),
  avgAssists: real('avg_assists').notNull().default(0),
  updatedAt: timestamp('updated_at').defaultNow(),
})
