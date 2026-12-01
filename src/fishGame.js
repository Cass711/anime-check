// PIXEL FISHING 游戏数据 + 逻辑 + 本地存档

export const RARITY = {
  COMMON: { label: 'COMMON', zh: '普通', color: '#7de2d1', weight: 60 },
  RARE: { label: 'RARE', zh: '稀有', color: '#a78bfa', weight: 26 },
  EPIC: { label: 'EPIC', zh: '史诗', color: '#ffd166', weight: 9 },
  LEGENDARY: { label: 'LEGENDARY', zh: '传说', color: '#ff8fab', weight: 4 },
  ANOMALY: { label: 'ANOMALY', zh: '异常', color: '#ff6b81', weight: 1 },
}

export const FISHES = [
  // —— PIXEL BEACH ——
  { id: 'minnow', en: 'PIXEL MINNOW', name: '像素小鱼', rarity: 'COMMON', zone: 'beach', emoji: '🐟', desc: '最常见的小鱼，像素就是它的本体。', coin: 2, catch: [0.9, 1.8] },
  { id: 'carp', en: 'GLITCH CARP', name: '故障鲤鱼', rarity: 'COMMON', zone: 'beach', emoji: '🐠', desc: '偶尔会卡住不动的鲤鱼。', coin: 3, catch: [0.9, 1.7] },
  { id: 'sardine', en: 'NEON SARDINE', name: '霓虹沙丁鱼', rarity: 'COMMON', zone: 'beach', emoji: '🐟', desc: '在夜里会发光的沙丁鱼。', coin: 2, catch: [0.8, 1.5] },
  { id: 'goby', en: 'SAND GOBY', name: '沙虾虎鱼', rarity: 'COMMON', zone: 'beach', emoji: '🐡', desc: '喜欢躲在沙子里的小鱼。', coin: 3, catch: [1.0, 1.9] },
  { id: 'boot', en: 'OLD BOOT', name: '旧靴子', rarity: 'COMMON', zone: 'beach', emoji: '👢', desc: '一只被遗忘的靴子。至少它很完整。', coin: 1, catch: [0.7, 1.3], special: true },
  { id: 'coin', en: 'LOST COIN', name: '遗失硬币', rarity: 'COMMON', zone: 'beach', emoji: '🪙', desc: '一枚不知道属于谁的硬币。', coin: 5, catch: [0.7, 1.3], special: true },
  { id: 'duck', en: 'RUBBER DUCK', name: '橡皮鸭', rarity: 'RARE', zone: 'beach', emoji: '🦆', desc: '它从浴缸逃到了海里。', coin: 8, catch: [1.2, 2.2] },
  { id: 'crab', en: 'CORRUPTED CRAB', name: '损坏螃蟹', rarity: 'RARE', zone: 'beach', emoji: '🦀', desc: '横着走，偶尔会穿模。', coin: 9, catch: [1.2, 2.0] },
  { id: 'wifi', en: 'WIFI JELLYFISH', name: 'WiFi 水母', rarity: 'RARE', zone: 'beach', emoji: '🪼', desc: '靠近它，手机会满格信号。', coin: 12, catch: [1.3, 2.3], special: true },
  { id: 'bottle', en: 'MYSTERY BOTTLE', name: '神秘漂流瓶', rarity: 'RARE', zone: 'beach', emoji: '🍾', desc: '里面塞着一封看不清的信。', coin: 10, catch: [1.2, 2.0], special: true },
  { id: 'errorfish', en: 'ERROR FISH', name: '404 错误鱼', rarity: 'EPIC', zone: 'beach', emoji: '🐟', desc: '这条鱼不存在。HTTP 404。', coin: 20, catch: [1.5, 2.5], special: true },

  // —— MIDNIGHT OCEAN ——
  { id: 'eel', en: 'MOONLIGHT EEL', name: '月光鳗鱼', rarity: 'RARE', zone: 'midnight', emoji: '🪱', desc: '在月光下泛着银光。', coin: 12, catch: [1.3, 2.3] },
  { id: 'squid', en: 'STARLIGHT SQUID', name: '星光鱿鱼', rarity: 'RARE', zone: 'midnight', emoji: '🦑', desc: '会喷出星光的鱿鱼。', coin: 13, catch: [1.3, 2.2] },
  { id: 'midjelly', en: 'MIDNIGHT JELLYFISH', name: '午夜水母', rarity: 'RARE', zone: 'midnight', emoji: '🪼', desc: '只在午夜浮出水面。', coin: 14, catch: [1.4, 2.4] },
  { id: 'marlin', en: 'DEEP BLUE MARLIN', name: '深海蓝枪鱼', rarity: 'EPIC', zone: 'midnight', emoji: '🐟', desc: '快得像一道蓝色闪电。', coin: 25, catch: [1.4, 2.2] },
  { id: 'angler', en: 'LANTERN ANGLER', name: '灯笼鮟鱇', rarity: 'EPIC', zone: 'midnight', emoji: '🐡', desc: '用头顶的灯笼照亮深海。', coin: 28, catch: [1.5, 2.4] },
  { id: 'phone', en: 'OLD PHONE', name: '一台旧手机', rarity: 'RARE', zone: 'midnight', emoji: '📱', desc: '还能开机，屏保是一片海。', coin: 15, catch: [1.2, 2.0], special: true },
  { id: 'memory', en: 'MEMORY FRAGMENT', name: '记忆碎片', rarity: 'RARE', zone: 'midnight', emoji: '💭', desc: '一段不属于你的回忆。', coin: 16, catch: [1.3, 2.1], special: true },
  { id: 'glitchshark', en: 'GLITCH SHARK', name: '故障鲨鱼', rarity: 'EPIC', zone: 'midnight', emoji: '🦈', desc: '它的身体在数据里闪烁。', coin: 30, catch: [1.4, 2.2], special: true },

  // —— DIGITAL ABYSS ——
  { id: 'octopus', en: 'BINARY OCTOPUS', name: '二进制章鱼', rarity: 'EPIC', zone: 'abyss', emoji: '🐙', desc: '八条触手只会数 0 和 1。', coin: 30, catch: [1.5, 2.3] },
  { id: 'voidEel', en: 'NULL VOID EEL', name: '空值鳗鱼', rarity: 'EPIC', zone: 'abyss', emoji: '🪱', desc: '它的身体里是 null。', coin: 32, catch: [1.5, 2.4] },
  { id: 'leviathan', en: 'DATA LEVIATHAN', name: '数据利维坦', rarity: 'LEGENDARY', zone: 'abyss', emoji: '🐋', desc: '传说中吞下整个数据库的巨兽。', coin: 80, catch: [1.8, 2.8] },
  { id: 'lostdata', en: 'LOST DATA', name: '遗失的数据碎片', rarity: 'LEGENDARY', zone: 'abyss', emoji: '💾', desc: '一块被格式化的过去。', coin: 60, catch: [1.7, 2.6], special: true },
  { id: 'unknownmemory', en: 'UNKNOWN MEMORY', name: '未知记忆', rarity: 'LEGENDARY', zone: 'abyss', emoji: '📄', desc: '一封没有寄出的信。', coin: 65, catch: [1.7, 2.6], special: true },
  { id: 'shoefish', en: 'SHOE FISH', name: '穿鞋的鱼', rarity: 'ANOMALY', zone: 'abyss', emoji: '🐟', desc: '它给自己穿上了一双鞋。', coin: 100, catch: [2.0, 3.0], special: true },
  { id: 'talkingjelly', en: 'TALKING JELLYFISH', name: '会说话的水母', rarity: 'ANOMALY', zone: 'abyss', emoji: '🪼', desc: '「人类，你钓到我了。」', coin: 90, catch: [1.9, 2.8], special: true },
  { id: 'syscode', en: 'SYSTEM ERROR CODE', name: '系统错误代码', rarity: 'ANOMALY', zone: 'abyss', emoji: '⚠️', desc: '0x800FISH。无法解析。', coin: 95, catch: [1.9, 2.8], special: true },

  // —— 补充 COMMON（+9） ——
  { id: 'pixelguppy', en: 'PIXEL GUPPY', name: '像素孔雀鱼', rarity: 'COMMON', zone: 'beach', emoji: '🐟', desc: '尾巴是一排会闪的像素。', coin: 2, catch: [0.9, 1.7] },
  { id: 'lagcarp', en: 'LAG CARP', name: '掉帧鲤鱼', rarity: 'COMMON', zone: 'beach', emoji: '🐠', desc: '游一步，卡三下。', coin: 3, catch: [0.9, 1.8] },
  { id: 'bufferfish', en: 'BUFFER FISH', name: '缓冲鱼', rarity: 'COMMON', zone: 'beach', emoji: '🐡', desc: '它需要一点时间加载。', coin: 3, catch: [0.8, 1.6] },
  { id: 'cookiefish', en: 'COOKIE FISH', name: '饼干鱼', rarity: 'COMMON', zone: 'beach', emoji: '🍪', desc: '闻起来像过期三年的饼干。', coin: 4, catch: [0.8, 1.5], special: true },
  { id: 'spamfish', en: 'SPAM MAIL FISH', name: '垃圾邮件鱼', rarity: 'COMMON', zone: 'midnight', emoji: '✉️', desc: '钓上来就给你塞广告。', coin: 4, catch: [0.8, 1.5], special: true },
  { id: 'loadingfish', en: 'LOADING FISH', name: '加载中鱼', rarity: 'COMMON', zone: 'midnight', emoji: '🐟', desc: '它的一半身体还没加载出来。', coin: 3, catch: [0.9, 1.7] },
  { id: 'cursorfish', en: 'CURSOR FISH', name: '光标鱼', rarity: 'COMMON', zone: 'void', emoji: '🖱️', desc: '一直在游，但没人点击它。', coin: 5, catch: [0.9, 1.8] },
  { id: 'hexfish', en: 'HEX FISH', name: '十六进制鱼', rarity: 'COMMON', zone: 'void', emoji: '🐟', desc: '它只会说 0 到 F。', coin: 5, catch: [0.9, 1.8] },
  { id: 'offscreenfish', en: 'OFF-SCREEN FISH', name: '屏幕外鱼', rarity: 'COMMON', zone: 'void', emoji: '🐠', desc: '你总觉得它在，但看不到。', coin: 4, catch: [0.8, 1.6] },

  // —— 补充 RARE（+1） ——
  { id: 'tabfish', en: 'TAB FISH', name: '多标签鱼', rarity: 'RARE', zone: 'void', emoji: '🐟', desc: '它同时活在 47 个窗口里。', coin: 18, catch: [1.3, 2.3], special: true },

  // —— 补充 EPIC（+2） ——
  { id: 'firewallwhale', en: 'FIREWALL WHALE', name: '防火墙鲸鱼', rarity: 'EPIC', zone: 'void', emoji: '🐋', desc: '它吞下过很多病毒。', coin: 38, catch: [1.5, 2.5] },
  { id: 'matrixsalmon', en: 'MATRIX SALMON', name: '矩阵三文鱼', rarity: 'EPIC', zone: 'void', emoji: '🐟', desc: '逆流而上，穿过数据流。', coin: 40, catch: [1.5, 2.4] },

  // —— 补充 LEGENDARY（+2） ——
  { id: 'godfish', en: '404 GODFISH', name: '404 之神鱼', rarity: 'LEGENDARY', zone: 'void', emoji: '🐟', desc: '你找到了它，但它不在这里。', coin: 120, catch: [1.8, 2.8], special: true },
  { id: 'timewhale', en: 'TIME WHALE', name: '时间鲸', rarity: 'LEGENDARY', zone: 'void', emoji: '🐋', desc: '它游过去的地方，时间会慢半拍。', coin: 110, catch: [1.8, 2.7], special: true },

  // —— 补充 ANOMALY（+2） ——
  { id: 'voidmanifest', en: 'VOID MANIFEST', name: '虚空实体', rarity: 'ANOMALY', zone: 'void', emoji: '👁️', desc: '它看着你，像在看一个链接。', coin: 150, catch: [2.0, 3.0], special: true },
  { id: 'deletedself', en: 'DELETED SELF', name: '删除自己', rarity: 'ANOMALY', zone: 'void', emoji: '🗑️', desc: '它刚才还在，现在是一条「已删除」。', coin: 140, catch: [1.9, 2.9], special: true },
]

export const ZONES = [
  { id: 'beach', en: 'PIXEL BEACH', zh: '像素海滩', unlock: 0, desc: '温暖的海滩，新手的天堂。', sky: '#1a1a3e' },
  { id: 'midnight', en: 'MIDNIGHT OCEAN', zh: '午夜海洋', unlock: 10, desc: '深蓝的午夜海域，藏着更稀有的生物。', sky: '#141433' },
  { id: 'abyss', en: 'DIGITAL ABYSS', zh: '数字深渊', unlock: 20, desc: '数据与海洋交汇的深渊。', sky: '#0e0e26' },
  { id: 'void', en: 'VOID DEEP', zh: '虚空深海', unlock: 50, desc: '现实与虚空之间，连光都会被吞噬。', sky: '#05050f' },
]

export const RODS = [
  { id: 'basic', en: 'BASIC ROD', name: '普通鱼竿', cost: 0, desc: '一根普通的鱼竿。', rareBonus: 0, easeBonus: 0, specialBonus: 0 },
  { id: 'lucky', en: 'LUCKY ROD', name: '幸运鱼竿', cost: 120, desc: '似乎能带来好运。', rareBonus: 1.5, easeBonus: 0.3, specialBonus: 0.03 },
  { id: 'deep', en: 'DEEP ROD', name: '深海鱼竿', cost: 320, desc: '能钓到更深更稀有的东西。', rareBonus: 3.0, easeBonus: 0.6, specialBonus: 0.06 },
  { id: 'pro', en: 'PRO ROD', name: '专业鱼竿', cost: 600, desc: '职业钓手的标准配置。', rareBonus: 5.0, easeBonus: 1.0, specialBonus: 0.1 },
  { id: 'legendary', en: 'LEGENDARY ROD', name: '传说鱼竿', cost: 1200, desc: '据说能钓到「不存在」的东西。', rareBonus: 8.0, easeBonus: 1.5, specialBonus: 0.2 },
]

export const BAITS = [
  { id: 'none', en: 'NO BAIT', name: '无鱼饵', cost: 0, desc: '什么都不放，看运气。', rareMult: 1, specialMult: 1, anomalyMult: 1 },
  { id: 'basic_bait', en: 'BASIC BAIT', name: '普通鱼饵', cost: 5, desc: '稍微提升稀有概率。', rareMult: 1.15, specialMult: 1, anomalyMult: 1 },
  { id: 'advanced_bait', en: 'ADVANCED BAIT', name: '高级鱼饵', cost: 15, desc: '明显提升稀有和特殊。', rareMult: 1.35, specialMult: 1.2, anomalyMult: 1 },
  { id: 'rare_bait', en: 'RARE BAIT', name: '稀有鱼饵', cost: 40, desc: '稀有概率大幅提升。', rareMult: 1.7, specialMult: 1.5, anomalyMult: 1.2 },
  { id: 'anomaly_bait', en: 'ANOMALY BAIT', name: '异常鱼饵', cost: 100, desc: '据说能引来「不该存在」的东西。', rareMult: 1, specialMult: 1.5, anomalyMult: 2.5 },
]

export const ACHIEVEMENTS = [
  { id: 'first', en: 'FIRST CATCH', zh: '第一次成功钓鱼', desc: '钓到你的第一条鱼。' },
  { id: 'collector', en: 'FISH COLLECTOR', zh: '收集 10 种生物', desc: '图鉴收集 10 种。' },
  { id: 'abyss', en: 'DEEP SEA EXPLORER', zh: '解锁数字深渊', desc: '解锁第三片海域。' },
  { id: 'anomaly', en: 'ANOMALY HUNTER', zh: '捕获所有异常生物', desc: '集齐所有 ANOMALY 生物。' },
  { id: 'unlucky', en: 'UNLUCKY FISHERMAN', zh: '连续 5 次没钓到鱼', desc: '连续失手 5 次。' },
]

const SAVE_KEY = 'pixel_fishing_save'

export function defaultSave() {
  return {
    coins: 0,
    rod: 'basic',
    zone: 'beach',
    bait: 'none',
    collection: {},
    achievements: [],
    casts: 0,
    consecutiveFails: 0,
  }
}

export function loadSave() {
  try {
    const d = JSON.parse(localStorage.getItem(SAVE_KEY) || '{}')
    return { ...defaultSave(), ...d }
  } catch {
    return defaultSave()
  }
}

export function saveGame(s) {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(s))
  } catch {
    /* ignore */
  }
}

export function getFish(id) {
  return FISHES.find((f) => f.id === id)
}

export function getZone(id) {
  return ZONES.find((z) => z.id === id)
}

export function getRod(id) {
  return RODS.find((r) => r.id === id)
}

export function getBait(id) {
  return BAITS.find((b) => b.id === id) || BAITS[0]
}

export function collectedCount(collection) {
  return Object.keys(collection).filter((k) => (collection[k] || 0) > 0).length
}

// 按海域 + 鱼竿 + 鱼饵 + 保底 选一条鱼（统一数值模块）
export function pickFish(zoneId, rodId, baitId = 'none', pity = 0) {
  const rod = getRod(rodId) || RODS[0]
  const bait = getBait(baitId)
  const pool = FISHES.filter((f) => f.zone === zoneId)
  // 保底：连续普通超过 10 次后，稀有概率逐步提升
  const pityMult = 1 + Math.max(0, pity - 10) * 0.15
  const weights = pool.map((f) => {
    const base = RARITY[f.rarity].weight
    let w = base
    if (f.rarity !== 'COMMON') w = base * (1 + rod.rareBonus * 0.35) * bait.rareMult * pityMult
    if (f.special) w = w * (1 + rod.specialBonus * 10) * bait.specialMult
    if (f.rarity === 'ANOMALY') w = w * bait.anomalyMult
    return { f, w }
  })
  const total = weights.reduce((a, b) => a + b.w, 0)
  let r = Math.random() * total
  for (const { f, w } of weights) {
    r -= w
    if (r <= 0) return f
  }
  return pool[0]
}

// —— 钓鱼随机事件 ——
export const RANDOM_EVENTS = [
  { id: 'storm', name: '暴雨来袭', icon: '☔', desc: '稀有鱼被冲到了浅水区。', effect: 'rare_up' },
  { id: 'glow', name: '海面异常光芒', icon: '✦', desc: '传说生物似乎被吸引了。', effect: 'legendary_up' },
  { id: 'merchant', name: '神秘商人', icon: '◈', desc: '他出双倍价格收购你的鱼。', effect: 'sell_x2' },
  { id: 'bottle', name: '漂流瓶', icon: '🍾', desc: '你捞到了一个额外的奖励。', effect: 'bonus' },
]

export function rollEvent() {
  if (Math.random() < 0.15) {
    return RANDOM_EVENTS[Math.floor(Math.random() * RANDOM_EVENTS.length)]
  }
  return null
}

// 咬钩窗口时间（秒），鱼竿 easeBonus 延长
export function catchWindow(fish, rodId) {
  const rod = getRod(rodId) || RODS[0]
  const [lo, hi] = fish.catch
  const base = lo + Math.random() * (hi - lo)
  return base + rod.easeBonus
}

export function rarityOf(fish) {
  return RARITY[fish.rarity]
}
