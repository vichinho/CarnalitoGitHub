// Data curada del meta actual (Patch 11.x)
// Fuente: VCT stats + meta competitivo
// TODO: migrar a DB para actualizaciones dinámicas por parche

export interface AgentRecommendation {
  name: string
  role: 'Duelista' | 'Iniciador' | 'Controlador' | 'Centinela'
  tier: 'S' | 'A' | 'B' | 'C'
  positions: string[]
  tips: string[]
  synergyWith: string[]
}

export interface MapRecommendations {
  mapId: string
  mapName: string
  description: string
  agents: AgentRecommendation[]
}

export const agentRecommendationsByMap: Record<string, MapRecommendations> = {
  ascent: {
    mapId: 'ascent',
    mapName: 'Ascent',
    description: 'Mapa abierto con mid muy importante. Controladores y centinelas dominan.',
    agents: [
      {
        name: 'Killjoy', role: 'Centinela', tier: 'S',
        positions: ['B site flanco derecho', 'A site corner post-plant', 'Mid market hold'],
        tips: ['Su Nanoswarm en B main es casi obligatoria', 'Lockdown gana rounds en A site'],
        synergyWith: ['Sova', 'Omen'],
      },
      {
        name: 'Jett', role: 'Duelista', tier: 'S',
        positions: ['A main peek', 'Mid top aggro', 'B site entry'],
        tips: ['Aggro temprano en A main presiona al equipo contrario', 'Dash en B link es muy efectiva'],
        synergyWith: ['Sova', 'Breach'],
      },
      {
        name: 'Sova', role: 'Iniciador', tier: 'S',
        positions: ['Recon desde mid', 'A main reveal', 'B main info gather'],
        tips: ['Recon Bolt en A heaven es información clave', 'Owl Drone para checkear B hall'],
        synergyWith: ['Jett', 'Killjoy'],
      },
      {
        name: 'Omen', role: 'Controlador', tier: 'A',
        positions: ['Mid smoke', 'A site execute', 'B main smoke'],
        tips: ['Smokes en mid top y B stairs para ejecutar B', 'Paranoia en A main es muy molesta'],
        synergyWith: ['Killjoy', 'Jett'],
      },
    ],
  },
  bind: {
    mapId: 'bind',
    mapName: 'Bind',
    description: 'Sin mid clásico. Los teleportadores cambian el ritmo del juego.',
    agents: [
      {
        name: 'Raze', role: 'Duelista', tier: 'S',
        positions: ['A short peek', 'B garden entry', 'Teleport aggro'],
        tips: ['Satchel combo en A short es muy efectiva', 'Blast Pack en B site para posiciones altas'],
        synergyWith: ['Fade', 'Brimstone'],
      },
      {
        name: 'Fade', role: 'Iniciador', tier: 'S',
        positions: ['Info gather en ambos sites', 'Anti-heal con Haunt', 'Clear corners con Seize'],
        tips: ['Haunt en B long revela a todos los que esperan', 'Trail + Nightfall para ejecutar A'],
        synergyWith: ['Raze', 'Viper'],
      },
      {
        name: 'Brimstone', role: 'Controlador', tier: 'A',
        positions: ['A site smokes', 'B site smokes', 'Mid showers'],
        tips: ['Stim Beacon para rushes en B', 'Tres smokes en A main hace la entrada más segura'],
        synergyWith: ['Raze', 'Fade'],
      },
      {
        name: 'Deadlock', role: 'Centinela', tier: 'A',
        positions: ['A lamps flanco', 'B CT hold', 'Post-plant en teleports'],
        tips: ['GravNet en el teleport defiende contra rushes', 'Barrier Mesh en CT corta rotaciones'],
        synergyWith: ['Raze', 'Brimstone'],
      },
    ],
  },
  haven: {
    mapId: 'haven',
    mapName: 'Haven',
    description: 'Único mapa con 3 sitios. Requiere mucha rotación y comunicación.',
    agents: [
      {
        name: 'Neon', role: 'Duelista', tier: 'S',
        positions: ['A short rush', 'C long aggro', 'B site entry'],
        tips: ['Velocidad de Neon es ideal para presionar los 3 sites', 'High Gear para rotaciones rápidas'],
        synergyWith: ['Cypher', 'Omen'],
      },
      {
        name: 'Cypher', role: 'Centinela', tier: 'S',
        positions: ['B site hold', 'C long trap', 'A flanco watch'],
        tips: ['Trapwire en C long da información crucial', 'Spy Camera en B permite ver 2 ángulos'],
        synergyWith: ['Neon', 'Sova'],
      },
      {
        name: 'Omen', role: 'Controlador', tier: 'S',
        positions: ['C site smokes', 'Mid garage', 'B site execute'],
        tips: ['TP a A heaven en pistola sorprende mucho', 'Smokes en garage cortan rotaciones'],
        synergyWith: ['Neon', 'Cypher'],
      },
      {
        name: 'Sova', role: 'Iniciador', tier: 'A',
        positions: ['A long recon', 'C long reveal', 'Post-plant desde B'],
        tips: ['Recon en A heaven revela a todos los que esperan', 'Drone en C long para check rápido'],
        synergyWith: ['Cypher', 'Omen'],
      },
    ],
  },
  icebox: {
    mapId: 'icebox',
    mapName: 'Icebox',
    description: 'Mapa vertical con muchos ángulos altos. Viper es casi obligatoria.',
    agents: [
      {
        name: 'Viper', role: 'Controlador', tier: 'S',
        positions: ['B green/yellow smokes', 'A site wall', 'Mid control'],
        tips: ['Viper Wall desde spawn divide A completamente', 'Pit en B con Orb hace el site casi indefendible'],
        synergyWith: ['Killjoy', 'Sova'],
      },
      {
        name: 'Killjoy', role: 'Centinela', tier: 'S',
        positions: ['B site turret', 'A corner hold', 'Post-plant control'],
        tips: ['Turret en B yellow da información de push temprano', 'Lockdown en A gana rounds definitivamente'],
        synergyWith: ['Viper', 'Sova'],
      },
      {
        name: 'Sova', role: 'Iniciador', tier: 'S',
        positions: ['A main recon', 'B green reveal', 'Post-plant desde containers'],
        tips: ['Recon en A main revela rush temprano', 'Shock darts en B pit para post-plant damage'],
        synergyWith: ['Viper', 'Killjoy'],
      },
      {
        name: 'Sage', role: 'Centinela', tier: 'A',
        positions: ['B main wall block', 'A boost helper', 'Site anchor'],
        tips: ['Wall en B main bloquea pushes y da altura', 'Slow orb en A ramp corta timing de rotaciones'],
        synergyWith: ['Viper', 'Sova'],
      },
    ],
  },
  lotus: {
    mapId: 'lotus',
    mapName: 'Lotus',
    description: 'Tres sitios con puertas rotantes. Alta movilidad y controladores flexibles.',
    agents: [
      {
        name: 'Clove', role: 'Controlador', tier: 'S',
        positions: ['A main smoke', 'B site execute', 'C floral smoke'],
        tips: ['Puede smokear después de morir — enorme ventaja en 3 sitios', 'Meddle para slow en entradas de sitio'],
        synergyWith: ['Tejo', 'Vyse'],
      },
      {
        name: 'Tejo', role: 'Iniciador', tier: 'S',
        positions: ['A main reveal', 'B site entry', 'Anti-plant en C'],
        tips: ['Guided Salvo para post-plant damage a distancia', 'Stealth Drone para revisar corners en C'],
        synergyWith: ['Clove', 'Yoru'],
      },
      {
        name: 'Vyse', role: 'Centinela', tier: 'A',
        positions: ['C corner trap', 'B flank watch', 'Post-plant anchor'],
        tips: ['Arc Rose bloquea ángulos en puertas rotantes', 'Shear corta rushes en A main perfectamente'],
        synergyWith: ['Clove', 'Tejo'],
      },
      {
        name: 'Yoru', role: 'Duelista', tier: 'A',
        positions: ['Fakeouts entre sitios', 'A aggro', 'TP flanks'],
        tips: ['Dimensional Drift para revisar los 3 sitios en ULT', 'Decoy en puertas rotantes confunde rotaciones'],
        synergyWith: ['Clove', 'Tejo'],
      },
    ],
  },
  abyss: {
    mapId: 'abyss',
    mapName: 'Abyss',
    description: 'Sin paredes en los bordes. Alta movilidad y líneas de visión largas.',
    agents: [
      {
        name: 'Jett', role: 'Duelista', tier: 'S',
        positions: ['A peek aggro', 'Mid control', 'B entry dash'],
        tips: ['Cuidado con Updraft cerca de los bordes', 'Dash para escapar después de un peek'],
        synergyWith: ['Clove', 'Sova'],
      },
      {
        name: 'Clove', role: 'Controlador', tier: 'S',
        positions: ['Mid smokes', 'A site execute', 'B main smoke'],
        tips: ['Fumble para slow en las entradas largas', 'Pick-Me-Up post-muerte para control extendido'],
        synergyWith: ['Jett', 'Vyse'],
      },
      {
        name: 'Vyse', role: 'Centinela', tier: 'S',
        positions: ['B flank trap', 'A site hold', 'Edge corner watch'],
        tips: ['Arc Rose en esquinas de bordes fuerza posiciones malas', 'Razorvine para post-plant control'],
        synergyWith: ['Clove', 'Sova'],
      },
      {
        name: 'Sova', role: 'Iniciador', tier: 'A',
        positions: ['A long recon', 'B main info', 'Mid reveal'],
        tips: ['Las líneas largas de Abyss hacen el Recon Bolt muy efectivo', 'Owl Drone para revisar bordes con seguridad'],
        synergyWith: ['Jett', 'Clove'],
      },
    ],
  },
  sunset: {
    mapId: 'sunset',
    mapName: 'Sunset',
    description: 'Control de flancos crítico. Mid da acceso a ambos sitios.',
    agents: [
      {
        name: 'Omen', role: 'Controlador', tier: 'S',
        positions: ['Mid smoke', 'B site execute', 'A CT aggro'],
        tips: ['TP sorpresa desde CT a A confunde defensas', 'Smokes en mid dejan a ciegas las rotaciones enemigas'],
        synergyWith: ['Cypher', 'Breach'],
      },
      {
        name: 'Cypher', role: 'Centinela', tier: 'S',
        positions: ['B alley flanco', 'A site hold', 'Mid camera'],
        tips: ['Camera en mid da info de rotaciones constantemente', 'Trapwire en B alley es casi inescapable'],
        synergyWith: ['Omen', 'Breach'],
      },
      {
        name: 'Breach', role: 'Iniciador', tier: 'A',
        positions: ['A main flash', 'B site entry', 'Mid push support'],
        tips: ['Aftershock en B lobby para post-plant', 'Rolling Thunder en mid despeja múltiples ángulos'],
        synergyWith: ['Omen', 'Neon'],
      },
      {
        name: 'Sova', role: 'Iniciador', tier: 'A',
        positions: ['B reveal', 'A long recon', 'Post-plant info'],
        tips: ['Recon Bolt en B site revela pushes temprano', 'Shock Dart para post-plant damage desde mid'],
        synergyWith: ['Omen', 'Cypher'],
      },
    ],
  },
}
