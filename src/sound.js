// 统一音效管理（Web Audio API 合成，柔和、非刺耳）
// 首次用户交互后才初始化 AudioContext（浏览器限制）。
let ctx = null
let muted = false
let volume = 0.5

try {
  muted = localStorage.getItem('sound_muted') === '1'
  volume = parseFloat(localStorage.getItem('sound_volume') || '0.5') || 0.5
} catch {
  /* ignore */
}

function ensureCtx() {
  if (!ctx) {
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)()
    } catch {
      /* ignore */
    }
  }
  if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {})
  return ctx
}

function playTone(freq, dur, type = 'sine', vol = 1, when = 0) {
  const c = ensureCtx()
  if (!c || muted) return
  try {
    const osc = c.createOscillator()
    const gain = c.createGain()
    osc.type = type
    osc.frequency.value = freq
    const t = c.currentTime + when
    gain.gain.setValueAtTime(0.0001, t)
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0001, vol * volume), t + 0.012)
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    osc.connect(gain)
    gain.connect(c.destination)
    osc.start(t)
    osc.stop(t + dur + 0.05)
  } catch {
    /* ignore */
  }
}

export function sfxClick() {
  playTone(880, 0.05, 'square', 0.12)
}

export function sfxSuccess() {
  playTone(660, 0.08, 'sine', 0.18)
  playTone(880, 0.1, 'sine', 0.18, 0.07)
}

export function sfxCoin() {
  playTone(988, 0.06, 'square', 0.14)
  playTone(1319, 0.08, 'square', 0.14, 0.06)
}

export function sfxError() {
  playTone(200, 0.12, 'sawtooth', 0.1)
}

export function sfxUnlock() {
  playTone(523, 0.1, 'sine', 0.2)
  playTone(659, 0.1, 'sine', 0.2, 0.09)
  playTone(784, 0.16, 'sine', 0.2, 0.18)
}

export function sfxRare() {
  playTone(784, 0.08, 'triangle', 0.24)
  playTone(988, 0.08, 'triangle', 0.24, 0.08)
  playTone(1175, 0.18, 'triangle', 0.24, 0.16)
}

export function setMuted(m) {
  muted = m
  try {
    localStorage.setItem('sound_muted', m ? '1' : '0')
  } catch {
    /* ignore */
  }
}

export function setVolume(v) {
  volume = v
  try {
    localStorage.setItem('sound_volume', String(v))
  } catch {
    /* ignore */
  }
}

export function isMuted() {
  return muted
}

export function getVolume() {
  return volume
}

export function toggleMuted() {
  setMuted(!muted)
  return muted
}
