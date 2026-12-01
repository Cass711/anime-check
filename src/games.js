// 摸鱼游戏大厅（FISHING ZONE）· 游戏注册表 + 本地数据
// 新增游戏：在 GAMES 里加一项，并在 FishingZone.jsx 里挂上对应组件即可。

export const GAMES = [
  {
    id: 'dontclick',
    en: 'DO NOT CLICK',
    cn: '请勿点击',
    desc: '系统警告你不要点击，但你真的会听话吗？',
    type: 'ABSURD / INTERACTIVE',
    color: '#ff6b81',
    icon: '▣',
    status: 'ready',
  },
  {
    id: 'runner404',
    en: '404 RUNNER',
    cn: '逃离错误服务器',
    desc: '你的数据即将被删除，快跑。',
    type: 'ARCADE',
    color: '#a78bfa',
    icon: '▸',
    status: 'ready',
  },
  {
    id: 'archaeology',
    en: 'INTERNET ARCHAEOLOGY',
    cn: '互联网考古',
    file: 'ARCHIVE.exe',
    subtitle: 'SOME THINGS WERE NEVER MEANT TO BE FOUND.',
    desc: '在一台陌生人的旧电脑里，寻找被遗忘的东西。',
    type: 'EXPLORE / MYSTERY',
    color: '#7de2d1',
    icon: '⌂',
    button: 'EXPLORE',
    status: 'ready',
  },
  {
    id: 'pixelfish',
    en: 'PIXEL FISHING',
    cn: '像素钓鱼',
    desc: '海里什么都有，就是不一定有鱼。',
    type: 'RELAX / COLLECTION',
    color: '#ffd166',
    icon: '≋',
    status: 'ready',
  },
  {
    id: 'humanorbot',
    en: 'HUMAN OR BOT',
    cn: '人类还是机器人？',
    file: 'BOT_DETECTOR.exe',
    subtitle: 'CAN YOU TELL THE DIFFERENCE?',
    desc: '你真的能分辨屏幕另一端的是谁吗？',
    type: 'PUZZLE / DETECTION',
    color: '#ff8fab',
    icon: '◉',
    button: 'START',
    status: 'ready',
  },
  {
    id: 'nothingtodo',
    en: 'NOTHING TO DO',
    cn: '无事发生',
    file: 'IDLE.exe',
    subtitle: "YOU DON'T HAVE TO DO ANYTHING.",
    desc: '这里没有任务。真的什么都没有。',
    type: 'RELAX / IDLE',
    color: '#7de2d1',
    icon: '⌂',
    button: 'ENTER',
    status: 'ready',
  },
  {
    id: 'glitchbeat',
    en: 'GLITCH BEAT',
    cn: '故障节拍',
    file: 'GLITCH_BEAT.exe',
    subtitle: 'THE SYSTEM HAS A HEARTBEAT.',
    desc: '你的心跳是否与系统同频？',
    type: 'RHYTHM / ARCADE / REFLEX',
    color: '#a78bfa',
    icon: '♪',
    button: 'PLAY',
    status: 'ready',
  },
]

const STATS_KEY = 'fish_zone_stats'

export function loadStats() {
  try {
    return JSON.parse(localStorage.getItem(STATS_KEY) || '{}')
  } catch {
    return {}
  }
}

export function saveStats(s) {
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify(s))
  } catch {
    /* ignore */
  }
}

// 记录一局：次数 +1，更新最高分
export function recordPlay(gameId, score) {
  const s = loadStats()
  const g = s[gameId] || { best: 0, plays: 0, achievements: [] }
  g.plays = (g.plays || 0) + 1
  if (score > (g.best || 0)) g.best = score
  g.achievements = g.achievements || []
  s[gameId] = g
  saveStats(s)
  return g
}

// 解锁成就，返回是否新解锁
export function unlockAchievement(gameId, key) {
  const s = loadStats()
  const g = s[gameId] || { best: 0, plays: 0, achievements: [] }
  g.achievements = g.achievements || []
  if (!g.achievements.includes(key)) {
    g.achievements.push(key)
    s[gameId] = g
    saveStats(s)
    return true
  }
  return false
}

// —— 摸鱼时间统计（按日期记录秒数） ——
const TIME_KEY = 'fish_zone_time'

export function recordFishingTime(seconds) {
  if (!seconds || seconds <= 0) return
  const today = new Date().toISOString().slice(0, 10)
  try {
    const t = JSON.parse(localStorage.getItem(TIME_KEY) || '{}')
    t[today] = (t[today] || 0) + seconds
    localStorage.setItem(TIME_KEY, JSON.stringify(t))
  } catch {
    /* ignore */
  }
}

export function getTodayFishingTime() {
  const today = new Date().toISOString().slice(0, 10)
  try {
    const t = JSON.parse(localStorage.getItem(TIME_KEY) || '{}')
    return t[today] || 0
  } catch {
    return 0
  }
}

// —— 摸鱼总统计（真实数据，非假数据） ——
export function getFishStats() {
  const s = loadStats()
  let plays = 0
  let achievements = 0
  Object.values(s).forEach((g) => {
    plays += g.plays || 0
    achievements += (g.achievements || []).length
  })
  return {
    totalGames: GAMES.filter((g) => g.status === 'ready').length,
    totalPlays: plays,
    achievements,
    todayTime: getTodayFishingTime(),
  }
}

// —— 隐藏成就 404: HUMAN NOT FOUND ——
const HIDDEN_KEY = 'fish_hidden_404'

export function isHiddenUnlocked() {
  try {
    return localStorage.getItem(HIDDEN_KEY) === '1'
  } catch {
    return false
  }
}

export function unlockHidden() {
  try {
    localStorage.setItem(HIDDEN_KEY, '1')
  } catch {
    /* ignore */
  }
}

// 六款可玩游戏都至少玩过一次
export function checkHidden() {
  const s = loadStats()
  return GAMES.filter((g) => g.status === 'ready').every((g) => (s[g.id]?.plays || 0) >= 1)
}

// —— 事件图鉴（通用，用于 DO NOT CLICK 等） ——
const EVENT_KEY = 'fish_events_'

export function recordEvent(gameId, eventId) {
  try {
    const list = JSON.parse(localStorage.getItem(EVENT_KEY + gameId) || '[]')
    if (!list.includes(eventId)) {
      list.push(eventId)
      localStorage.setItem(EVENT_KEY + gameId, JSON.stringify(list))
      return true
    }
  } catch {
    /* ignore */
  }
  return false
}

export function getEvents(gameId) {
  try {
    return JSON.parse(localStorage.getItem(EVENT_KEY + gameId) || '[]')
  } catch {
    return []
  }
}

// —— 打开/点击次数（用于大厅按热度排序，真实数据） ——
const OPEN_KEY = 'fish_zone_opens'

export function recordOpen(gameId) {
  try {
    const o = JSON.parse(localStorage.getItem(OPEN_KEY) || '{}')
    o[gameId] = (o[gameId] || 0) + 1
    localStorage.setItem(OPEN_KEY, JSON.stringify(o))
  } catch {
    /* ignore */
  }
}

export function getOpenCounts() {
  try {
    return JSON.parse(localStorage.getItem(OPEN_KEY) || '{}')
  } catch {
    return {}
  }
}

// —— 最近游玩记录 ——
const RECENT_KEY = 'fish_zone_recent'

export function recordRecent(gameId) {
  try {
    const r = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]')
    const filtered = r.filter((x) => x.id !== gameId)
    filtered.unshift({ id: gameId, at: Date.now() })
    localStorage.setItem(RECENT_KEY, JSON.stringify(filtered.slice(0, 8)))
  } catch {
    /* ignore */
  }
}

export function getRecent() {
  try {
    return JSON.parse(localStorage.getItem(RECENT_KEY) || '[]')
  } catch {
    return []
  }
}

// —— 累计金币（跨游戏汇总，用于玩家档案） ——
export function getTotalCoins() {
  let total = 0
  try {
    total += parseInt(localStorage.getItem('runner404_coins') || '0', 10) || 0
  } catch {
    /* ignore */
  }
  try {
    total += parseInt(localStorage.getItem('fish_coins') || '0', 10) || 0
  } catch {
    /* ignore */
  }
  try {
    total += parseInt(localStorage.getItem('fish_wallet') || '0', 10) || 0
  } catch {
    /* ignore */
  }
  return total
}

// —— 统一玩家档案 ——
export function getProfile() {
  const s = loadStats()
  let plays = 0
  let achievements = 0
  const best = {}
  Object.entries(s).forEach(([id, g]) => {
    plays += g.plays || 0
    achievements += (g.achievements || []).length
    if (g.best > 0) best[id] = g.best
  })
  return {
    nickname: localStorage.getItem('nickname') || '匿名',
    totalPlays: plays,
    achievements,
    totalCoins: getTotalCoins(),
    todayTime: getTodayFishingTime(),
    best,
  }
}
