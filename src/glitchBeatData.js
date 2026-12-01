// GLITCH BEAT 数据：模式、音乐风格、判定窗口、成就、吉祥物提示

export const MODES = {
  normal: {
    id: 'normal',
    name: 'NORMAL MODE',
    cn: '普通模式',
    desc: '速度平缓，判定宽松，适合初次体验。',
    bpmMult: 1,
    speedMult: 1,
    perfect: 80,
    great: 140,
    good: 210,
    duration: 45000,
    color: '#7de2d1',
  },
  hard: {
    id: 'hard',
    name: 'HARD MODE',
    cn: '困难模式',
    desc: '速度更快，节奏更复杂，判定收紧。',
    bpmMult: 1.3,
    speedMult: 1.45,
    perfect: 55,
    great: 105,
    good: 165,
    duration: 45000,
    color: '#ff8fab',
  },
  endless: {
    id: 'endless',
    name: 'ENDLESS MODE',
    cn: '无尽模式',
    desc: '速度持续增加，直到失误三次。',
    bpmMult: 1,
    speedMult: 1,
    perfect: 65,
    great: 120,
    good: 185,
    duration: Infinity,
    color: '#a78bfa',
  },
}

// 真实无版权钢琴曲（公共领域 / CC0，来源 Internet Archive "Serenity: Classical Piano"）
export const MUSIC_STYLES = {
  hungarian: {
    id: 'hungarian', name: 'HUNGARIAN RHAPSODY', cn: '匈牙利狂想曲 No.2', url: '/music/hungarian.mp3', bpm: 132, color: '#ff8fab',
  },
  clairdelune: {
    id: 'clairdelune', name: 'CLAIR DE LUNE', cn: '月光 · 德彪西', url: '/music/clairdelune.mp3', bpm: 66, color: '#a78bfa',
  },
  blackkey: {
    id: 'blackkey', name: 'BLACK KEY ETUDE', cn: '黑键练习曲', url: '/music/blackkey.mp3', bpm: 132, color: '#ffd166',
  },
  gymnopedie: {
    id: 'gymnopedie', name: 'GYMNOPÉDIE', cn: '裸体歌舞 No.1', url: '/music/gymnopedie.mp3', bpm: 72, color: '#7de2d1',
  },
  moonlight: {
    id: 'moonlight', name: 'MOONLIGHT SONATA', cn: '月光奏鸣曲 第一乐章', url: '/music/moonlight1.mp3', bpm: 66, color: '#60a5fa',
  },
  nocturne: {
    id: 'nocturne', name: 'NOCTURNE OP.9', cn: '夜曲 · 肖邦', url: '/music/nocturne_eflat.mp3', bpm: 66, color: '#a78bfa',
  },
  rondo: {
    id: 'rondo', name: 'RONDO ALLA TURCA', cn: '土耳其进行曲 · 莫扎特', url: '/music/rondo_turca.mp3', bpm: 120, color: '#ffd166',
  },
  traumerei: {
    id: 'traumerei', name: 'TRÄUMEREI', cn: '梦幻曲 · 舒曼', url: '/music/traumerei.mp3', bpm: 60, color: '#7de2d1',
  },
  fantasie: {
    id: 'fantasie', name: 'FANTAISIE IMPROMPTU', cn: '幻想即兴曲 · 肖邦', url: '/music/fantasie_impromptu.mp3', bpm: 84, color: '#ff8fab',
  },
  bumblebee: {
    id: 'bumblebee', name: 'FLIGHT OF BUMBLEBEE', cn: '野蜂飞舞', url: '/music/bumblebee.mp3', bpm: 160, color: '#ff6b81',
  },
  revolutionary: {
    id: 'revolutionary', name: 'REVOLUTIONARY ETUDE', cn: '革命练习曲 · 肖邦', url: '/music/revolutionary.mp3', bpm: 112, color: '#c084fc',
  },
  furelise: {
    id: 'furelise', name: 'FÜR ELISE', cn: '致爱丽丝 · 贝多芬', url: '/music/furelise.mp3', bpm: 72, color: '#60a5fa',
  },
}

export const LANES = [0, 1, 2, 3]
export const LANE_KEYS = ['D', 'F', 'J', 'K']
export const LANE_COLORS = ['#a78bfa', '#7de2d1', '#ff8fab', '#ffd166']

export const TILE_TYPES = {
  normal: { label: 'NORMAL', color: '#a78bfa', bonus: 0 },
  glitch: { label: 'GLITCH', color: '#ff6b81', bonus: 40 },
  bonus: { label: 'BONUS', color: '#ffd166', bonus: 60 },
  long: { label: 'LONG', color: '#7de2d1', bonus: 20 },
  unknown: { label: 'UNKNOWN', color: '#ff8fab', bonus: 30 },
}

export const ACHIEVEMENTS = [
  { key: 'first', name: 'FIRST BEAT', cn: '完成第一次游戏。' },
  { key: 'perfect10', name: 'PERFECT TEN', cn: '连续获得 10 次 PERFECT。' },
  { key: 'combo50', name: 'COMBO MASTER', cn: '达成 50 连击。' },
  { key: 'combo100', name: 'SYSTEM AWAKENED', cn: '达成 100 连击。' },
  { key: 'nomiss', name: 'NO MISS', cn: '一局游戏没有 MISS。' },
  { key: 'allstyles', name: 'DIGITAL MUSICIAN', cn: '完成三种音乐风格的挑战。' },
  { key: 'endless3min', name: 'UNBREAKABLE SIGNAL', cn: '在无尽模式中生存 3 分钟。' },
]

export const COMBO_TITLES = [
  { at: 100, text: 'SYSTEM AWAKENED.' },
  { at: 50, text: 'OVERLOAD.' },
  { at: 30, text: 'STABLE CONNECTION.' },
  { at: 10, text: 'NICE SIGNAL.' },
]

export const GHOST_LINES = {
  start: '你确定要和系统比节奏？',
  combo30: '等等，你好像真的有点东西。',
  perfectStreak: '我开始怀疑你的身体是不是由节拍器组成的。',
  struggling: '别紧张，我也没有节奏感。',
  end: '音乐结束了。你的存在还在。',
}

export const VERDICTS = [
  { max: 30, text: '系统检测到你与节奏存在严重分歧。' },
  { max: 60, text: '信号基本稳定，但仍有改进空间。' },
  { max: 85, text: '你的心跳已经成功接入服务器。' },
  { max: Infinity, text: 'ERROR: HUMAN RHYTHM EXCEEDS SYSTEM LIMIT.' },
]

export function verdictFor(acc) {
  for (const v of VERDICTS) {
    if (acc <= v.max) return v.text
  }
  return VERDICTS[VERDICTS.length - 1].text
}
