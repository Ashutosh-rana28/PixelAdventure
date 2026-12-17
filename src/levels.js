export const MAX_LEVEL = 20;

export const LEVELS = {
  // ===== LEVELS 1–5 (CORE WORLDS) =====
  1: {
    id: 1,
    name: 'FOREST WORLD',
    shortName: 'FOREST',
    cardColor: '#17664f',
    theme: 'forest',
    worldWidth: 1600,
    skyTop: 0x0d1b36,
    skyBottom: 0x1e3f5c,
    farColor: 0x173b47,
    nearColor: 0x1c6652,
    starColor: 0xffffff,
    platformKey: 'platform-forest',
    groundKey: 'ground-forest',
    hasGround: true,
    hasLava: false,
    slippery: false,
    spawn: [90, 500],
    platforms: [
      [220, 475],
      [430, 395],
      [650, 315],
      [880, 405],
      [1100, 325],
      [1320, 245],
      [1490, 210]
    ],
    walls: [
      [1210, 480]
    ],
    coins: [
      [220, 435],
      [430, 355],
      [650, 275],
      [765, 515],
      [880, 365],
      [1100, 285],
      [1320, 205],
      [1425, 175]
    ],
    goal: [1505, 162]
  },

  2: {
    id: 2,
    name: 'LAVA KINGDOM',
    shortName: 'LAVA',
    cardColor: '#a34222',
    theme: 'lava',
    worldWidth: 1600,
    skyTop: 0x240f1c,
    skyBottom: 0x4f1d24,
    farColor: 0x3b1720,
    nearColor: 0x612426,
    starColor: 0xffa45b,
    platformKey: 'platform-lava',
    groundKey: 'ground-lava',
    hasGround: true,
    hasLava: true,
    slippery: false,
    spawn: [150, 430],
    platforms: [
      [150, 480],
      [360, 405],
      [580, 325],
      [800, 415],
      [1020, 335],
      [1240, 420],
      [1440, 395]
    ],
    coins: [
      [150, 440],
      [360, 365],
      [580, 285],
      [800, 375],
      [1020, 295],
      [1240, 380],
      [1360, 330],
      [1490, 330]
    ],
    fireEnemies: [
      { x: 470, y: 365, minX: 290, maxX: 660, speed: 95 },
      { x: 910, y: 295, minX: 730, maxX: 1120, speed: -105 }
    ],
    boss: {
      key: 'boss',
      name: 'LAVA KING',
      x: 1420,
      y: 335,
      minX: 1200,
      maxX: 1530,
      speed: 80,
      health: 5,
      phases: 1
    }
  },

  3: {
    id: 3,
    name: 'ICE WORLD',
    shortName: 'ICE',
    cardColor: '#1d6fa5',
    theme: 'ice',
    worldWidth: 1800,
    skyTop: 0x0f2744,
    skyBottom: 0x2c6496,
    farColor: 0x3b6e9c,
    nearColor: 0x6eaad9,
    starColor: 0xdbeafe,
    platformKey: 'platform-ice',
    groundKey: 'ground-ice',
    hasGround: true,
    hasLava: false,
    slippery: false,
    spawn: [90, 500],
    platforms: [
      [240, 470],
      [470, 390],
      [710, 310],
      [950, 400],
      [1190, 320],
      [1430, 250],
      [1670, 220]
    ],
    walls: [
      [1070, 480]
    ],
    coins: [
      [240, 430],
      [470, 350],
      [710, 270],
      [830, 515],
      [950, 360],
      [1190, 280],
      [1430, 210],
      [1600, 175]
    ],
    icicles: [
      [350, 40],
      [590, 40],
      [830, 40],
      [1070, 40],
      [1310, 40],
      [1540, 40]
    ],
    goal: [1685, 172]
  },

  4: {
    id: 4,
    name: 'DESERT RUINS',
    shortName: 'DESERT',
    cardColor: '#b87324',
    theme: 'desert',
    worldWidth: 1800,
    skyTop: 0x452236,
    skyBottom: 0xd68345,
    farColor: 0x995a2b,
    nearColor: 0xc9843b,
    starColor: 0xffe4a3,
    platformKey: 'platform-desert',
    groundKey: 'ground-desert',
    hasGround: true,
    hasLava: false,
    slippery: false,
    spawn: [90, 500],
    platforms: [
      [210, 475],
      [690, 350],
      [1160, 360],
      [1670, 230]
    ],
    walls: [
      [825, 480]
    ],
    movingPlatforms: [
      { x: 370, y: 410, toX: 520, toY: 410, duration: 2000 },
      { x: 920, y: 455, toX: 920, toY: 315, duration: 2200 },
      { x: 1360, y: 315, toX: 1510, toY: 255, duration: 2100 }
    ],
    spikes: [
      [340, 546],
      [540, 546],
      [760, 546],
      [1040, 546],
      [1290, 546],
      [1520, 546]
    ],
    coins: [
      [210, 435],
      [445, 365],
      [620, 515],
      [690, 310],
      [920, 270],
      [1160, 320],
      [1435, 225],
      [1610, 185]
    ],
    goal: [1685, 182]
  },

  5: {
    id: 5,
    name: 'SKY CASTLE',
    shortName: 'SKY',
    cardColor: '#6d3bb8',
    theme: 'sky',
    worldWidth: 2000,
    skyTop: 0x161238,
    skyBottom: 0x4b2e83,
    farColor: 0x33225e,
    nearColor: 0x52398f,
    starColor: 0xfde68a,
    platformKey: 'platform-sky',
    groundKey: null,
    hasGround: false,
    hasLava: false,
    slippery: false,
    spawn: [130, 410],
    platforms: [
      [130, 470],
      [340, 410],
      [560, 350],
      [780, 420],
      [1000, 340],
      [1220, 270],
      [1440, 350],
      [1610, 440],
      [1770, 440],
      [1910, 440],
      [1660, 325],
      [1860, 325]
    ],
    coins: [
      [130, 430],
      [340, 370],
      [560, 310],
      [780, 380],
      [1000, 300],
      [1220, 230],
      [1440, 310],
      [1660, 285],
      [1860, 285]
    ],
    flyingEnemies: [
      { x: 450, y: 300, minX: 300, maxX: 620, speed: 95, ampY: 22 },
      { x: 890, y: 310, minX: 740, maxX: 1060, speed: -105, ampY: 25 },
      { x: 1330, y: 245, minX: 1180, maxX: 1470, speed: 110, ampY: 20 }
    ],
    boss: {
      key: 'dragon-boss',
      name: 'SKY DRAGON KING',
      x: 1810,
      y: 360,
      minX: 1580,
      maxX: 1930,
      speed: 90,
      health: 8,
      phases: 1,
      projectileKey: 'boss-fireball',
      shootDelay: 2000
    }
  },

  // ===== LEVELS 6–9 (NEON CYBER CITY & JUNGLE TEMPLE) =====
  6: {
    id: 6,
    name: 'NEON CYBER CITY I',
    shortName: 'CYBER I',
    cardColor: '#0e7490',
    theme: 'cyber',
    worldWidth: 2000,
    skyTop: 0x090d24,
    skyBottom: 0x1a1446,
    farColor: 0x1e2959,
    nearColor: 0x0f4c75,
    starColor: 0x22d3ee,
    platformKey: 'platform-cyber',
    groundKey: 'ground-cyber',
    hasGround: true,
    hasLava: false,
    slippery: false,
    spawn: [90, 500],
    platforms: [
      [230, 470],
      [460, 385],
      [960, 340],
      [1480, 310],
      [1870, 220]
    ],
    walls: [
      [1150, 480]
    ],
    movingPlatforms: [
      { x: 640, y: 400, toX: 790, toY: 340, duration: 1900 },
      { x: 1240, y: 390, toX: 1360, toY: 390, duration: 1700 },
      { x: 1650, y: 310, toX: 1750, toY: 250, duration: 1750 }
    ],
    spikes: [
      [460, 546],
      [880, 546],
      [1350, 546],
      [1620, 546]
    ],
    lasers: [
      { x: 720, y: 470, phase: 0 },
      { x: 1410, y: 470, phase: 1400 }
    ],
    flyingEnemies: [
      { key: 'cyber-drone', x: 560, y: 295, minX: 400, maxX: 820, speed: 130, ampY: 18 },
      { key: 'cyber-drone', x: 1290, y: 255, minX: 1120, maxX: 1520, speed: -140, ampY: 22 }
    ],
    coins: [
      [230, 430], [460, 345], [715, 315], [960, 300],
      [1290, 340], [1480, 270], [1700, 225], [1810, 180]
    ],
    goal: [1885, 172]
  },

  7: {
    id: 7,
    name: 'NEON CYBER CITY II',
    shortName: 'CYBER II',
    cardColor: '#0284c7',
    theme: 'cyber',
    worldWidth: 2100,
    skyTop: 0x070a1c,
    skyBottom: 0x24134d,
    farColor: 0x281e5d,
    nearColor: 0x0e5a8a,
    starColor: 0xf472b6,
    platformKey: 'platform-cyber',
    groundKey: 'ground-cyber',
    hasGround: true,
    hasLava: false,
    slippery: false,
    spawn: [90, 500],
    platforms: [
      [220, 470],
      [700, 355],
      [1220, 310],
      [1960, 215]
    ],
    walls: [
      [940, 480],
      [1580, 480]
    ],
    movingPlatforms: [
      { x: 400, y: 425, toX: 540, toY: 365, duration: 1700 },
      { x: 1020, y: 440, toX: 1020, toY: 300, duration: 1800 },
      { x: 1420, y: 340, toX: 1520, toY: 260, duration: 1650 },
      { x: 1720, y: 300, toX: 1840, toY: 235, duration: 1600 }
    ],
    spikes: [
      [330, 546], [590, 546], [830, 546],
      [1120, 546], [1390, 546], [1690, 546]
    ],
    lasers: [
      { x: 490, y: 470, phase: 200 },
      { x: 1090, y: 470, phase: 900 },
      { x: 1630, y: 470, phase: 1600 }
    ],
    flyingEnemies: [
      { key: 'cyber-drone', x: 520, y: 270, minX: 350, maxX: 740, speed: 145, ampY: 20 },
      { key: 'cyber-drone', x: 1180, y: 230, minX: 990, maxX: 1410, speed: -150, ampY: 24 },
      { key: 'cyber-drone', x: 1720, y: 195, minX: 1550, maxX: 1890, speed: 155, ampY: 18 }
    ],
    coins: [
      [220, 430], [470, 345], [700, 315], [1020, 255],
      [1220, 270], [1470, 240], [1780, 210], [1900, 175]
    ],
    goal: [1975, 168]
  },

  8: {
    id: 8,
    name: 'JUNGLE TEMPLE I',
    shortName: 'TEMPLE I',
    cardColor: '#15803d',
    theme: 'temple',
    worldWidth: 2100,
    skyTop: 0x0b261d,
    skyBottom: 0x1d4d35,
    farColor: 0x133827,
    nearColor: 0x226640,
    starColor: 0xa7f3d0,
    platformKey: 'platform-temple',
    groundKey: 'ground-temple',
    hasGround: true,
    hasLava: false,
    slippery: false,
    spawn: [90, 500],
    platforms: [
      [230, 470],
      [480, 385],
      [980, 370],
      [1470, 290],
      [1960, 220]
    ],
    walls: [
      [750, 480],
      [1690, 480]
    ],
    movingPlatforms: [
      { x: 650, y: 420, toX: 650, toY: 310, duration: 1850 },
      { x: 1200, y: 390, toX: 1340, toY: 330, duration: 1750 },
      { x: 1760, y: 310, toX: 1860, toY: 250, duration: 1700 }
    ],
    spikes: [
      [350, 546], [560, 546], [870, 546],
      [1130, 546], [1390, 546], [1600, 546], [1810, 546]
    ],
    lasers: [
      { x: 1050, y: 470, phase: 400 },
      { x: 1540, y: 470, phase: 1200 }
    ],
    flyingEnemies: [
      { key: 'temple-bat', x: 520, y: 290, minX: 340, maxX: 720, speed: 140, ampY: 28 },
      { key: 'temple-bat', x: 1250, y: 250, minX: 1060, maxX: 1490, speed: -150, ampY: 24 },
      { key: 'temple-bat', x: 1760, y: 200, minX: 1580, maxX: 1910, speed: 155, ampY: 22 }
    ],
    coins: [
      [230, 430], [480, 345], [650, 265], [980, 330],
      [1270, 310], [1470, 250], [1810, 225], [1910, 180]
    ],
    goal: [1975, 172]
  },

  9: {
    id: 9,
    name: 'JUNGLE TEMPLE II',
    shortName: 'TEMPLE II',
    cardColor: '#166534',
    theme: 'temple',
    worldWidth: 2200,
    skyTop: 0x071e16,
    skyBottom: 0x1a4731,
    farColor: 0x0f3021,
    nearColor: 0x1e5c3a,
    starColor: 0xfde047,
    platformKey: 'platform-temple',
    groundKey: 'ground-temple',
    hasGround: true,
    hasLava: false,
    slippery: false,
    spawn: [90, 500],
    platforms: [
      [220, 470],
      [710, 330],
      [1240, 355],
      [1760, 265],
      [2070, 210]
    ],
    walls: [
      [500, 480],
      [1480, 480]
    ],
    movingPlatforms: [
      { x: 380, y: 420, toX: 430, toY: 330, duration: 1650 },
      { x: 960, y: 435, toX: 1080, toY: 325, duration: 1600 },
      { x: 1550, y: 390, toX: 1660, toY: 295, duration: 1550 },
      { x: 1890, y: 270, toX: 1960, toY: 225, duration: 1500 }
    ],
    spikes: [
      [310, 546], [600, 546], [830, 546], [1070, 546],
      [1330, 546], [1600, 546], [1860, 546]
    ],
    lasers: [
      { x: 790, y: 470, phase: 0 },
      { x: 1290, y: 470, phase: 800 },
      { x: 1730, y: 470, phase: 1600 }
    ],
    flyingEnemies: [
      { key: 'temple-bat', x: 560, y: 260, minX: 380, maxX: 780, speed: 155, ampY: 26 },
      { key: 'temple-bat', x: 1180, y: 245, minX: 980, maxX: 1440, speed: -165, ampY: 26 },
      { key: 'temple-bat', x: 1720, y: 195, minX: 1530, maxX: 1950, speed: 170, ampY: 24 }
    ],
    coins: [
      [220, 430], [410, 315], [710, 290], [1020, 320],
      [1240, 315], [1610, 270], [1760, 225], [2010, 170]
    ],
    goal: [2085, 162]
  },

  // ===== LEVEL 10 (MINI-BOSS: CYBER WARDEN) =====
  10: {
    id: 10,
    name: 'CYBER CITADEL',
    shortName: 'WARDEN',
    cardColor: '#7e22ce',
    theme: 'cyber',
    isBossLevel: true,
    worldWidth: 1800,
    skyTop: 0x09081f,
    skyBottom: 0x2e1065,
    farColor: 0x1e1b4b,
    nearColor: 0x4c1d95,
    starColor: 0x38bdf8,
    platformKey: 'platform-cyber',
    groundKey: 'ground-cyber',
    hasGround: true,
    hasLava: false,
    slippery: false,
    spawn: [110, 500],
    platforms: [
      [240, 470],
      [480, 390],
      [740, 330],
      [1000, 410],
      [1260, 435],
      [1480, 325],
      [1680, 435]
    ],
    movingPlatforms: [
      { x: 1380, y: 425, toX: 1560, toY: 425, duration: 1700 }
    ],
    lasers: [
      { x: 610, y: 470, phase: 0 },
      { x: 1120, y: 470, phase: 1100 }
    ],
    flyingEnemies: [
      { key: 'cyber-drone', x: 640, y: 260, minX: 430, maxX: 880, speed: 150, ampY: 20 }
    ],
    coins: [
      [240, 430], [480, 350], [740, 290], [1000, 370],
      [1260, 395], [1480, 285], [1680, 395]
    ],
    boss: {
      key: 'cyber-warden',
      name: 'CYBER WARDEN',
      x: 1520,
      y: 350,
      minX: 1230,
      maxX: 1700,
      speed: 120,
      health: 10,
      phases: 2,
      projectileKey: 'laser-bolt',
      shootDelay: 1450
    }
  },

  // ===== LEVELS 11–14 (VOLCANIC CAVERN & FROZEN PEAKS) =====
  11: {
    id: 11,
    name: 'VOLCANIC CAVERN I',
    shortName: 'VOLCANO I',
    cardColor: '#b91c1c',
    theme: 'volcano',
    worldWidth: 2100,
    skyTop: 0x1c070a,
    skyBottom: 0x5c1414,
    farColor: 0x3f1014,
    nearColor: 0x731d19,
    starColor: 0xfb923c,
    platformKey: 'platform-volcano',
    groundKey: 'ground-volcano',
    hasGround: true,
    hasLava: true,
    slippery: false,
    spawn: [150, 420],
    platforms: [
      [150, 475],
      [640, 375],
      [1150, 345],
      [1680, 315],
      [1970, 235]
    ],
    disappearingPlatforms: [
      { x: 390, y: 425, solidMs: 1850, offMs: 1200, phase: 0 },
      { x: 900, y: 395, solidMs: 1850, offMs: 1200, phase: 900 },
      { x: 1420, y: 345, solidMs: 1800, offMs: 1250, phase: 400 },
      { x: 1830, y: 270, solidMs: 1800, offMs: 1250, phase: 1100 }
    ],
    icicles: [
      { x: 520, y: 38, key: 'falling-rock' },
      { x: 1020, y: 38, key: 'falling-rock' },
      { x: 1550, y: 38, key: 'falling-rock' }
    ],
    fireEnemies: [
      { x: 750, y: 325, minX: 540, maxX: 980, speed: 145 },
      { x: 1320, y: 275, minX: 1120, maxX: 1560, speed: -155 }
    ],
    coins: [
      [150, 435], [390, 380], [640, 335], [900, 350],
      [1150, 305], [1420, 300], [1680, 275], [1900, 195]
    ],
    goal: [1985, 188]
  },

  12: {
    id: 12,
    name: 'VOLCANIC CAVERN II',
    shortName: 'VOLCANO II',
    cardColor: '#991b1b',
    theme: 'volcano',
    worldWidth: 2200,
    skyTop: 0x170508,
    skyBottom: 0x521112,
    farColor: 0x380d12,
    nearColor: 0x6b1a16,
    starColor: 0xfdba74,
    platformKey: 'platform-volcano',
    groundKey: 'ground-volcano',
    hasGround: true,
    hasLava: true,
    slippery: false,
    spawn: [150, 420],
    platforms: [
      [150, 475],
      [880, 355],
      [1620, 315],
      [2070, 225]
    ],
    movingPlatforms: [
      { x: 580, y: 410, toX: 700, toY: 365, duration: 1650 },
      { x: 1320, y: 375, toX: 1440, toY: 325, duration: 1600 }
    ],
    disappearingPlatforms: [
      { x: 370, y: 430, solidMs: 1650, offMs: 1250, phase: 0 },
      { x: 1110, y: 390, solidMs: 1650, offMs: 1250, phase: 800 },
      { x: 1850, y: 270, solidMs: 1600, offMs: 1250, phase: 400 }
    ],
    icicles: [
      { x: 480, y: 38, key: 'falling-rock' },
      { x: 980, y: 38, key: 'falling-rock' },
      { x: 1490, y: 38, key: 'falling-rock' },
      { x: 1950, y: 38, key: 'falling-rock' }
    ],
    fireEnemies: [
      { x: 640, y: 300, minX: 460, maxX: 900, speed: 155 },
      { x: 1220, y: 280, minX: 1020, maxX: 1480, speed: -165 },
      { x: 1750, y: 245, minX: 1560, maxX: 1960, speed: 165 }
    ],
    coins: [
      [150, 435], [370, 385], [640, 335], [880, 315],
      [1110, 345], [1380, 295], [1620, 275], [2010, 185]
    ],
    goal: [2085, 178]
  },

  13: {
    id: 13,
    name: 'FROZEN PEAKS I',
    shortName: 'PEAKS I',
    cardColor: '#0369a1',
    theme: 'peaks',
    worldWidth: 2200,
    skyTop: 0x0a1e38,
    skyBottom: 0x255c8a,
    farColor: 0x386a96,
    nearColor: 0x67a3d4,
    starColor: 0xe0f2fe,
    platformKey: 'platform-peaks',
    groundKey: 'ground-peaks',
    hasGround: true,
    hasLava: false,
    slippery: false,
    spawn: [90, 500],
    platforms: [
      [230, 470],
      [740, 350],
      [1420, 315],
      [2070, 215]
    ],
    walls: [
      [1080, 480]
    ],
    disappearingPlatforms: [
      { x: 480, y: 405, solidMs: 1700, offMs: 1200, phase: 200 },
      { x: 940, y: 390, solidMs: 1700, offMs: 1200, phase: 950 },
      { x: 1650, y: 270, solidMs: 1650, offMs: 1200, phase: 500 },
      { x: 1870, y: 240, solidMs: 1650, offMs: 1200, phase: 1150 }
    ],
    movingPlatforms: [
      { x: 1190, y: 410, toX: 1270, toY: 325, duration: 1750 }
    ],
    spikes: [
      [420, 546], [850, 546], [1340, 546], [1760, 546]
    ],
    icicles: [
      [350, 38], [620, 38], [950, 38], [1310, 38], [1560, 38], [1820, 38]
    ],
    coins: [
      [230, 430], [480, 360], [740, 310], [940, 345],
      [1230, 315], [1420, 275], [1650, 225], [2010, 175]
    ],
    goal: [2085, 168]
  },

  14: {
    id: 14,
    name: 'FROZEN PEAKS II',
    shortName: 'PEAKS II',
    cardColor: '#0284c7',
    theme: 'peaks',
    worldWidth: 2300,
    skyTop: 0x07172e,
    skyBottom: 0x1e4e7a,
    farColor: 0x2f5f8c,
    nearColor: 0x5c97c9,
    starColor: 0xf0f9ff,
    platformKey: 'platform-peaks',
    groundKey: 'ground-peaks',
    hasGround: true,
    hasLava: false,
    slippery: false,
    spawn: [90, 500],
    platforms: [
      [220, 470],
      [920, 340],
      [1640, 300],
      [2170, 205]
    ],
    walls: [
      [680, 480],
      [1420, 480]
    ],
    disappearingPlatforms: [
      { x: 440, y: 405, solidMs: 1500, offMs: 1200, phase: 0 },
      { x: 1160, y: 390, solidMs: 1500, offMs: 1200, phase: 750 },
      { x: 1850, y: 265, solidMs: 1450, offMs: 1200, phase: 350 },
      { x: 2010, y: 235, solidMs: 1450, offMs: 1200, phase: 1000 }
    ],
    movingPlatforms: [
      { x: 760, y: 420, toX: 810, toY: 335, duration: 1600 },
      { x: 1490, y: 390, toX: 1540, toY: 300, duration: 1550 }
    ],
    spikes: [
      [340, 546], [570, 546], [1020, 546], [1310, 546],
      [1740, 546], [1980, 546]
    ],
    icicles: [
      [340, 38], [580, 38], [840, 38], [1120, 38],
      [1560, 38], [1800, 38], [2020, 38]
    ],
    flyingEnemies: [
      { key: 'sky-enemy', x: 580, y: 270, minX: 380, maxX: 820, speed: 155, ampY: 22 },
      { key: 'sky-enemy', x: 1280, y: 245, minX: 1080, maxX: 1520, speed: -165, ampY: 24 }
    ],
    coins: [
      [220, 430], [440, 360], [785, 325], [920, 300],
      [1160, 345], [1515, 290], [1850, 220], [2110, 165]
    ],
    goal: [2185, 158]
  },

  // ===== LEVEL 15 (MAJOR BOSS: FROST TITAN) =====
  15: {
    id: 15,
    name: 'TITAN SUMMIT',
    shortName: 'TITAN',
    cardColor: '#2563eb',
    theme: 'peaks',
    isBossLevel: true,
    worldWidth: 1900,
    skyTop: 0x09162e,
    skyBottom: 0x1d4ed8,
    farColor: 0x2c5282,
    nearColor: 0x60a5fa,
    starColor: 0xffffff,
    platformKey: 'platform-peaks',
    groundKey: 'ground-peaks',
    hasGround: true,
    hasLava: false,
    slippery: false,
    spawn: [110, 500],
    platforms: [
      [240, 470],
      [490, 390],
      [750, 320],
      [1020, 415],
      [1300, 435],
      [1540, 320],
      [1760, 435]
    ],
    disappearingPlatforms: [
      { x: 1410, y: 435, solidMs: 1900, offMs: 1000, phase: 0 }
    ],
    icicles: [
      { x: 1380, y: 38, key: 'icicle' },
      { x: 1640, y: 38, key: 'icicle' }
    ],
    flyingEnemies: [
      { key: 'sky-enemy', x: 630, y: 265, minX: 430, maxX: 880, speed: 155, ampY: 22 }
    ],
    coins: [
      [240, 430], [490, 350], [750, 280], [1020, 375],
      [1300, 395], [1540, 280], [1760, 395]
    ],
    boss: {
      key: 'frost-titan',
      name: 'FROST TITAN',
      x: 1600,
      y: 345,
      minX: 1270,
      maxX: 1790,
      speed: 115,
      health: 14,
      phases: 2,
      projectileKey: 'frost-bolt',
      shootDelay: 1400
    }
  },

  // ===== LEVELS 16–19 (SHADOW ABYSS & CELESTIAL VOID) =====
  16: {
    id: 16,
    name: 'SHADOW ABYSS I',
    shortName: 'ABYSS I',
    cardColor: '#581c87',
    theme: 'abyss',
    worldWidth: 2200,
    skyTop: 0x090414,
    skyBottom: 0x2e104d,
    farColor: 0x210b38,
    nearColor: 0x451a6e,
    starColor: 0xc084fc,
    platformKey: 'platform-abyss',
    groundKey: null,
    hasGround: false,
    hasLava: false,
    slippery: false,
    spawn: [130, 410],
    platforms: [
      [130, 470],
      [620, 360],
      [1150, 330],
      [1690, 300],
      [2080, 225]
    ],
    movingPlatforms: [
      { x: 340, y: 430, toX: 460, toY: 380, duration: 1550 },
      { x: 1380, y: 360, toX: 1500, toY: 300, duration: 1500 }
    ],
    disappearingPlatforms: [
      { x: 880, y: 365, solidMs: 1500, offMs: 1150, phase: 0 },
      { x: 1890, y: 265, solidMs: 1450, offMs: 1150, phase: 600 }
    ],
    lasers: [
      { x: 750, y: 310, phase: 0 },
      { x: 1590, y: 260, phase: 950 }
    ],
    flyingEnemies: [
      { key: 'void-drone', x: 520, y: 280, minX: 350, maxX: 720, speed: 170, ampY: 22 },
      { key: 'void-drone', x: 1080, y: 250, minX: 900, maxX: 1310, speed: -175, ampY: 25 },
      { key: 'void-drone', x: 1760, y: 215, minX: 1560, maxX: 1960, speed: 180, ampY: 22 }
    ],
    coins: [
      [130, 430], [400, 355], [620, 320], [880, 320],
      [1150, 290], [1440, 275], [1690, 260], [2020, 185]
    ],
    goal: [2095, 178]
  },

  17: {
    id: 17,
    name: 'SHADOW ABYSS II',
    shortName: 'ABYSS II',
    cardColor: '#4c1d95',
    theme: 'abyss',
    worldWidth: 2300,
    skyTop: 0x06030f,
    skyBottom: 0x260c42,
    farColor: 0x1b0830,
    nearColor: 0x3b155e,
    starColor: 0xe879f9,
    platformKey: 'platform-abyss',
    groundKey: null,
    hasGround: false,
    hasLava: false,
    slippery: false,
    spawn: [130, 410],
    platforms: [
      [130, 470],
      [810, 355],
      [1490, 315],
      [2180, 210]
    ],
    movingPlatforms: [
      { x: 330, y: 420, toX: 450, toY: 360, duration: 1450 },
      { x: 1010, y: 390, toX: 1130, toY: 325, duration: 1450 },
      { x: 1690, y: 320, toX: 1800, toY: 255, duration: 1400 }
    ],
    disappearingPlatforms: [
      { x: 630, y: 375, solidMs: 1400, offMs: 1150, phase: 0 },
      { x: 1310, y: 345, solidMs: 1400, offMs: 1150, phase: 700 },
      { x: 1990, y: 240, solidMs: 1350, offMs: 1150, phase: 350 }
    ],
    lasers: [
      { x: 540, y: 320, phase: 0 },
      { x: 1220, y: 290, phase: 750 },
      { x: 1890, y: 220, phase: 1400 }
    ],
    flyingEnemies: [
      { key: 'void-drone', x: 500, y: 265, minX: 330, maxX: 730, speed: 180, ampY: 24 },
      { key: 'void-drone', x: 1180, y: 240, minX: 980, maxX: 1420, speed: -185, ampY: 25 },
      { key: 'void-drone', x: 1840, y: 185, minX: 1620, maxX: 2050, speed: 190, ampY: 22 }
    ],
    coins: [
      [130, 430], [390, 345], [630, 330], [810, 315],
      [1070, 305], [1310, 300], [1745, 235], [2120, 170]
    ],
    goal: [2195, 162]
  },

  18: {
    id: 18,
    name: 'CELESTIAL VOID I',
    shortName: 'VOID I',
    cardColor: '#3730a3',
    theme: 'void',
    worldWidth: 2350,
    skyTop: 0x05081c,
    skyBottom: 0x1e1b5e,
    farColor: 0x171447,
    nearColor: 0x312e81,
    starColor: 0xfef08a,
    platformKey: 'platform-void',
    groundKey: null,
    hasGround: false,
    hasLava: false,
    slippery: false,
    spawn: [130, 410],
    platforms: [
      [130, 470],
      [830, 345],
      [1540, 305],
      [2220, 200]
    ],
    movingPlatforms: [
      { x: 340, y: 420, toX: 460, toY: 360, duration: 1400 },
      { x: 1050, y: 385, toX: 1170, toY: 315, duration: 1400 },
      { x: 1750, y: 305, toX: 1860, toY: 245, duration: 1350 }
    ],
    disappearingPlatforms: [
      { x: 640, y: 375, solidMs: 1350, offMs: 1150, phase: 200 },
      { x: 1350, y: 335, solidMs: 1350, offMs: 1150, phase: 800 },
      { x: 2030, y: 230, solidMs: 1300, offMs: 1150, phase: 450 }
    ],
    lasers: [
      { x: 550, y: 325, phase: 0 },
      { x: 1260, y: 290, phase: 700 },
      { x: 1940, y: 210, phase: 1350 }
    ],
    icicles: [
      { x: 740, y: 38, key: 'icicle' },
      { x: 1450, y: 38, key: 'icicle' },
      { x: 1940, y: 38, key: 'icicle' }
    ],
    flyingEnemies: [
      { key: 'void-drone', x: 520, y: 265, minX: 340, maxX: 740, speed: 185, ampY: 24 },
      { key: 'void-drone', x: 1220, y: 235, minX: 1010, maxX: 1460, speed: -195, ampY: 25 },
      { key: 'void-drone', x: 1890, y: 180, minX: 1680, maxX: 2100, speed: 200, ampY: 22 }
    ],
    coins: [
      [130, 430], [400, 345], [640, 330], [830, 305],
      [1110, 300], [1350, 290], [1805, 220], [2160, 160]
    ],
    goal: [2235, 152]
  },

  19: {
    id: 19,
    name: 'CELESTIAL VOID II',
    shortName: 'VOID II',
    cardColor: '#be185d',
    theme: 'void',
    worldWidth: 2400,
    skyTop: 0x090418,
    skyBottom: 0x4a0e3f,
    farColor: 0x2b0b38,
    nearColor: 0x6b1757,
    starColor: 0xf9a8d4,
    platformKey: 'platform-void',
    groundKey: null,
    hasGround: false,
    hasLava: false,
    slippery: false,
    spawn: [130, 410],
    platforms: [
      [130, 470],
      [840, 340],
      [1560, 300],
      [2260, 195]
    ],
    movingPlatforms: [
      { x: 340, y: 420, toX: 465, toY: 355, duration: 1350 },
      { x: 1060, y: 385, toX: 1185, toY: 310, duration: 1350 },
      { x: 1775, y: 300, toX: 1895, toY: 240, duration: 1300 }
    ],
    disappearingPlatforms: [
      { x: 645, y: 370, solidMs: 1280, offMs: 1150, phase: 0 },
      { x: 1370, y: 330, solidMs: 1280, offMs: 1150, phase: 640 },
      { x: 2075, y: 225, solidMs: 1250, offMs: 1150, phase: 320 }
    ],
    lasers: [
      { x: 555, y: 320, phase: 0 },
      { x: 960, y: 295, phase: 550 },
      { x: 1275, y: 285, phase: 1100 },
      { x: 1985, y: 205, phase: 1550 }
    ],
    icicles: [
      { x: 460, y: 38, key: 'icicle' },
      { x: 760, y: 38, key: 'icicle' },
      { x: 1180, y: 38, key: 'icicle' },
      { x: 1480, y: 38, key: 'icicle' },
      { x: 1900, y: 38, key: 'icicle' }
    ],
    flyingEnemies: [
      { key: 'void-drone', x: 520, y: 260, minX: 330, maxX: 760, speed: 195, ampY: 26 },
      { key: 'void-drone', x: 1230, y: 230, minX: 1010, maxX: 1490, speed: -205, ampY: 26 },
      { key: 'void-drone', x: 1940, y: 175, minX: 1700, maxX: 2150, speed: 210, ampY: 24 }
    ],
    coins: [
      [130, 430], [400, 340], [645, 325], [840, 300],
      [1120, 295], [1370, 285], [1835, 215], [2190, 155]
    ],
    goal: [2275, 148]
  },

  // ===== LEVEL 20 (FINAL BOSS: SHADOW EMPEROR, 3 PHASES) =====
  20: {
    id: 20,
    name: 'EMPEROR THRONE',
    shortName: 'EMPEROR',
    cardColor: '#9f1239',
    theme: 'void',
    isBossLevel: true,
    worldWidth: 2000,
    skyTop: 0x05010d,
    skyBottom: 0x4c0519,
    farColor: 0x2b041c,
    nearColor: 0x701a3e,
    starColor: 0xfca5a5,
    platformKey: 'platform-void',
    groundKey: null,
    hasGround: false,
    hasLava: false,
    slippery: false,
    spawn: [130, 410],
    platforms: [
      [130, 470],
      [350, 415],
      [580, 360],
      [810, 420],
      [1040, 360],
      [1260, 445],
      [1420, 445],
      [1580, 445],
      [1740, 445],
      [1900, 445],
      [1370, 315],
      [1620, 275],
      [1860, 315]
    ],
    movingPlatforms: [
      { x: 920, y: 390, toX: 1120, toY: 390, duration: 1500 }
    ],
    disappearingPlatforms: [
      { x: 1495, y: 315, solidMs: 1850, offMs: 950, phase: 0 },
      { x: 1740, y: 315, solidMs: 1850, offMs: 950, phase: 900 }
    ],
    lasers: [
      { x: 695, y: 310, phase: 0 },
      { x: 1150, y: 310, phase: 900 }
    ],
    flyingEnemies: [
      { key: 'void-drone', x: 580, y: 265, minX: 380, maxX: 820, speed: 175, ampY: 22 }
    ],
    coins: [
      [130, 430], [350, 375], [580, 320], [810, 380],
      [1040, 320], [1370, 275], [1620, 235], [1860, 275]
    ],
    boss: {
      key: 'shadow-emperor',
      name: 'SHADOW EMPEROR',
      x: 1700,
      y: 350,
      minX: 1320,
      maxX: 1920,
      speed: 115,
      health: 20,
      phases: 3,
      projectileKey: 'shadow-bolt',
      shootDelay: 1300
    }
  }
};
