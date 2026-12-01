import { useEffect, useRef, useState, useCallback } from 'react'
import { GAMES, recordPlay, unlockAchievement, loadStats } from '../../games.js'
import {
  MODES,
  MUSIC_STYLES,
  LANES,
  LANE_KEYS,
  LANE_COLORS,
  TILE_TYPES,
  ACHIEVEMENTS,
  COMBO_TITLES,
  GHOST_LINES,
  verdictFor,
} from '../../glitchBeatData.js'
import GameShell from './GameShell.jsx'

const game = GAMES.find((g) => g.id === 'glitchbeat')
const W = 400
const H = 600
const JUDGE_Y = 520
const LEAD_MS = 2200
const EXTRA_KEY = 'glitch_beat_extra'

function loadExtra() {
  try {
    return JSON.parse(localStorage.getItem(EXTRA_KEY) || '{}')
  } catch {
    return {}
  }
}
function saveExtra(e) {
  try {
    localStorage.setItem(EXTRA_KEY, JSON.stringify(e))
  } catch {
    /* ignore */
  }
}

// —— Web Audio 音频引擎 ——
class AudioEngine {
  constructor() {
    this.ctx = null
    this.musicOn = true
    this.sfxOn = true
  }
  init() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext
      if (AC) this.ctx = new AC()
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume()
  }
  tone(freq, dur, type = 'square', vol = 0.12, when = 0) {
    if (!this.ctx || !this.sfxOn) return
    const t = this.ctx.currentTime + when
    const o = this.ctx.createOscillator()
    const g = this.ctx.createGain()
    o.type = type
    o.frequency.setValueAtTime(freq, t)
    g.gain.setValueAtTime(vol, t)
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    o.connect(g)
    g.connect(this.ctx.destination)
    o.start(t)
    o.stop(t + dur)
  }
  kick() {
    if (!this.ctx || !this.musicOn) return
    this.tone(120, 0.12, 'sine', 0.25)
    this.tone(60, 0.18, 'sine', 0.18)
  }
  hit(level, base) {
    if (!this.ctx || !this.sfxOn) return
    const f = level === 'perfect' ? base * 2 : level === 'great' ? base * 1.5 : base
    this.tone(f, 0.09, 'square', 0.12)
  }
  miss() {
    if (!this.ctx || !this.sfxOn) return
    this.tone(90, 0.2, 'sawtooth', 0.15)
  }
  glitch() {
    if (!this.ctx || !this.sfxOn) return
    this.tone(200, 0.1, 'sawtooth', 0.15)
    this.tone(160, 0.12, 'square', 0.12, 0.03)
  }
  melodyNote(freq, dur, wave = 'square') {
    if (!this.ctx || !this.musicOn) return
    const t = this.ctx.currentTime
    const o = this.ctx.createOscillator()
    const g = this.ctx.createGain()
    o.type = wave
    o.frequency.setValueAtTime(freq, t)
    g.gain.setValueAtTime(0.11, t)
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    o.connect(g)
    g.connect(this.ctx.destination)
    o.start(t)
    o.stop(t + dur + 0.02)
  }
}

// —— 音符生成 ——
function generateNotes(mode, music, duration) {
  const m = MODES[mode]
  const bpm = MUSIC_STYLES[music].bpm * m.bpmMult
  const beatMs = 60000 / bpm
  const notes = []
  let t = LEAD_MS
  const end = LEAD_MS + duration
  let i = 0
  while (t < end) {
    // 每拍生成，偶尔半拍
    const step = Math.random() < 0.25 ? beatMs / 2 : beatMs
    if (Math.random() < 0.78) {
      const lane = LANES[Math.floor(Math.random() * LANES.length)]
      const roll = Math.random()
      let type = 'normal'
      if (mode !== 'normal' && t > 8000) {
        if (roll < 0.06) type = 'glitch'
        else if (roll < 0.12) type = 'bonus'
        else if (roll < 0.22) type = 'long'
        else if (roll < 0.26) type = 'unknown'
      }
      if (type === 'long') {
        notes.push({ id: i++, time: t, lane, type, duration: 500 + Math.min(900, (t / 1000) * 20) })
      } else {
        notes.push({ id: i++, time: t, lane, type, duration: 0 })
      }
      // DOUBLE：偶尔生成同拍第二轨
      if (mode !== 'normal' && Math.random() < 0.08) {
        let lane2 = lane
        while (lane2 === lane) lane2 = LANES[Math.floor(Math.random() * LANES.length)]
        notes.push({ id: i++, time: t, lane: lane2, type: 'normal', duration: 0 })
      }
    }
    t += step
  }
  return notes
}

export default function GlitchBeat({ onBack }) {
  const [phase, setPhase] = useState('menu') // menu | playing | result
  const [mode, setMode] = useState('normal')
  const [music, setMusic] = useState('hungarian')
  const [showHelp, setShowHelp] = useState(false)
  const [hud, setHud] = useState({ score: 0, combo: 0, lives: 3, acc: 100, progress: 0 })
  const [ghostLine, setGhostLine] = useState(GHOST_LINES.start)
  const [result, setResult] = useState(null)

  const canvasRef = useRef(null)
  const audioRef = useRef(null)
  const musicElRef = useRef(null)
  const notesRef = useRef([])
  const stateRef = useRef({})
  const rafRef = useRef(0)
  const keysRef = useRef({})
  const heldRef = useRef({})

  const [extra, setExtra] = useState(loadExtra)
  const musicOn = extra.musicOn !== false
  const sfxOn = extra.sfxOn !== false

  function getAudio() {
    if (!audioRef.current) audioRef.current = new AudioEngine()
    return audioRef.current
  }

  function setExtraField(patch) {
    setExtra((e) => {
      const next = { ...e, ...patch }
      saveExtra(next)
      return next
    })
  }

  function syncHud(s) {
    setHud({ score: s.score, combo: s.combo, lives: s.lives, acc: s.acc })
  }

  // 开始游戏
  function start() {
    const a = getAudio()
    a.init()
    a.musicOn = musicOn
    a.sfxOn = sfxOn

    const m = MODES[mode]
    const duration = m.duration === Infinity ? 300000 : m.duration
    const notes = generateNotes(mode, music, duration)

    const s = {
      mode,
      music,
      notes,
      startTime: 0,
      paused: false,
      pauseOffset: 0,
      pausedAt: 0,
      over: false,
      score: 0,
      combo: 0,
      maxCombo: 0,
      lives: 3,
      perfect: 0,
      great: 0,
      good: 0,
      miss: 0,
      total: notes.length,
      perfectStreak: 0,
      lastBeat: 0,
      speed: 0.26 * m.speedMult,
      glitchUntil: 0,
      shiftUntil: 0,
      endTime: duration + LEAD_MS,
      bestComboTitle: '',
      melodyIndex: 0,
    }
    stateRef.current = s
    notesRef.current = notes
    keysRef.current = {}
    heldRef.current = {}
    setHud({ score: 0, combo: 0, lives: 3, acc: 100 })
    setGhostLine(GHOST_LINES.start)
    setResult(null)
    setPhase('playing')

    // 等 playing 界面渲染 + 音频就绪后，同步启动音乐和游戏循环（消除延迟/跳变）
    const begin = () => {
      s.startTime = performance.now()
      const el = musicElRef.current
      if (el && musicOn) el.play().catch(() => {})
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      rafRef.current = requestAnimationFrame(loop)
    }

    setTimeout(() => {
      const el = musicElRef.current
      if (el && musicOn) {
        el.src = MUSIC_STYLES[music].url
        el.currentTime = 0
        if (el.readyState >= 2) begin()
        else el.addEventListener('canplay', begin, { once: true })
      } else {
        begin()
      }
    }, 50)
  }

  const loop = useCallback((now) => {
    const s = stateRef.current
    if (!s || s.over) return
    // 统一用 performance.now 计时（音乐和游戏循环在 begin 里同步启动，避免音频时间跳变）
    const elapsed = s.paused ? s.pausedAt - s.startTime - s.pauseOffset : now - s.startTime - s.pauseOffset
    const m = MODES[s.mode]

    // 无尽模式：速度递增
    if (s.mode === 'endless') {
      s.speed = Math.min(0.6, 0.26 + elapsed / 1000 * 0.02)
    }
    // UNKNOWN 方块触发的短暂加速
    let speed = s.speed
    if (elapsed < s.shiftUntil) speed *= 1.35

    // MISS 判定（音符完全错过）
    for (const n of s.notes) {
      if (n.hit !== undefined) continue
      if (elapsed > n.time + m.good) {
        n.hit = 'miss'
        handleMiss(s, n)
      }
    }

    // 无尽模式结束条件 / 固定时长结束
    if (s.lives <= 0 || (s.mode !== 'endless' && elapsed > s.endTime)) {
      finishGame(s, elapsed)
      return
    }

    draw(canvasRef.current, s, elapsed, speed, s.glitchUntil > elapsed)
    rafRef.current = requestAnimationFrame(loop)
  }, [])

  function handleHit(s, n, level) {
    const base = 440
    const points = level === 'perfect' ? 100 : level === 'great' ? 70 : 40
    const bonus = (TILE_TYPES[n.type]?.bonus || 0)
    s.score += points + bonus + Math.floor(s.combo * 0.5)
    s.combo += 1
    s.maxCombo = Math.max(s.maxCombo, s.combo)
    if (level === 'perfect') {
      s.perfect += 1
      s.perfectStreak += 1
      if (s.perfectStreak === 10) unlockAchievement('glitchbeat', 'perfect10')
      if (s.perfectStreak >= 8 && s.perfectStreak % 5 === 0) setGhostLine(GHOST_LINES.perfectStreak)
    } else {
      s.perfectStreak = 0
      if (level === 'great') s.great += 1
      else s.good += 1
    }
    // 连击里程碑
    for (const c of COMBO_TITLES) {
      if (s.combo === c.at) {
        s.bestComboTitle = c.text
        if (c.at === 30) setGhostLine(GHOST_LINES.combo30)
        if (c.at === 50) unlockAchievement('glitchbeat', 'combo50')
        if (c.at === 100) unlockAchievement('glitchbeat', 'combo100')
      }
    }
    // 特殊方块效果
    if (n.type === 'glitch') {
      s.glitchUntil = performance.now() + 400
      getAudio().glitch()
    }
    if (n.type === 'unknown') {
      s.shiftUntil = elapsed + 1200
      getAudio().glitch()
    }
    getAudio().hit(level, base)
    syncHud(s)
  }

  function handleMiss(s, n) {
    if (n.hit === 'miss') {
      // 已处理过的 miss 不重复扣命（用标记）
    }
    s.combo = 0
    s.perfectStreak = 0
    s.miss += 1
    s.lives -= 1
    getAudio().miss()
    setGhostLine(GHOST_LINES.struggling)
    syncHud(s)
  }

  function judge(s, lane, now) {
    const m = MODES[s.mode]
    const elapsed = s.paused ? s.pausedAt - s.startTime - s.pauseOffset : now - s.startTime - s.pauseOffset
    // 找该 lane 最近的未判定音符
    let best = null
    let bestDiff = Infinity
    for (const n of s.notes) {
      if (n.hit !== undefined || n.lane !== lane) continue
      const diff = Math.abs(n.time - elapsed)
      if (diff < bestDiff) {
        bestDiff = diff
        best = n
      }
    }
    if (!best) {
      // 空点击：断连击
      s.combo = 0
      s.perfectStreak = 0
      syncHud(s)
      return
    }
    if (bestDiff <= m.perfect) {
      best.hit = 'perfect'
      handleHit(s, best, 'perfect')
    } else if (bestDiff <= m.great) {
      best.hit = 'great'
      handleHit(s, best, 'great')
    } else if (bestDiff <= m.good) {
      best.hit = 'good'
      handleHit(s, best, 'good')
    } else {
      // 误差太大，无效
      s.combo = 0
      syncHud(s)
    }
  }

  function pressLane(lane) {
    const s = stateRef.current
    if (!s || s.over || s.paused || phase !== 'playing') return
    judge(s, lane, performance.now())
    // 长按标记
    heldRef.current[lane] = performance.now()
  }
  function releaseLane(lane) {
    heldRef.current[lane] = null
  }

  // 键盘
  useEffect(() => {
    function down(e) {
      if (phase !== 'playing') return
      const idx = LANE_KEYS.indexOf(e.key.toUpperCase())
      if (idx >= 0 && !keysRef.current[e.key]) {
        keysRef.current[e.key] = true
        pressLane(idx)
      }
    }
    function up(e) {
      const idx = LANE_KEYS.indexOf(e.key.toUpperCase())
      if (idx >= 0) {
        keysRef.current[e.key] = false
        releaseLane(idx)
      }
    }
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
    }
  }, [phase])

  // 进度条同步（低频，避免高频 setState）
  useEffect(() => {
    if (phase !== 'playing') return
    const iv = setInterval(() => {
      const s = stateRef.current
      if (!s || s.over) return
      const elapsed = s.paused ? s.pausedAt - s.startTime - s.pauseOffset : performance.now() - s.startTime - s.pauseOffset
      const prog =
        s.mode === 'endless'
          ? Math.min(100, (elapsed / 180000) * 100)
          : Math.min(100, ((elapsed - LEAD_MS) / (s.endTime - LEAD_MS)) * 100)
      setHud((h) => ({ ...h, progress: Math.max(0, Math.round(prog)) }))
    }, 200)
    return () => clearInterval(iv)
  }, [phase])

  // 暂停 / 焦点丢失
  useEffect(() => {
    function onBlur() {
      const s = stateRef.current
      if (s && !s.over && !s.paused && phase === 'playing') {
        s.paused = true
        s.pausedAt = performance.now()
      }
    }
    function onKey(e) {
      if (e.key === 'Escape' && phase === 'playing') {
        const s = stateRef.current
        if (!s) return
        if (s.paused) {
          s.pauseOffset += performance.now() - s.pausedAt
          s.paused = false
        } else {
          s.paused = true
          s.pausedAt = performance.now()
        }
      }
    }
    window.addEventListener('blur', onBlur)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('blur', onBlur)
      window.removeEventListener('keydown', onKey)
    }
  }, [phase])

  function finishGame(s, elapsed) {
    s.over = true
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    if (musicElRef.current) musicElRef.current.pause()
    const total = s.perfect + s.great + s.good + s.miss
    const acc = total > 0 ? Math.round(((s.perfect * 100 + s.great * 70 + s.good * 40) / (total * 100)) * 100) : 0
    recordPlay('glitchbeat', s.score)
    unlockAchievement('glitchbeat', 'first')
    if (s.miss === 0) unlockAchievement('glitchbeat', 'nomiss')
    if (s.mode === 'endless' && elapsed >= 180000) unlockAchievement('glitchbeat', 'endless3min')
    // 完成音乐风格
    const styles = new Set(extra.completedStyles || [])
    styles.add(s.music)
    if (styles.size >= 3) unlockAchievement('glitchbeat', 'allstyles')
    setExtraField({ completedStyles: [...styles] })
    // 各模式最高
    const modeBest = { ...(extra.modeBest || {}) }
    modeBest[s.mode] = Math.max(modeBest[s.mode] || 0, s.score)
    setExtraField({ modeBest })

    setResult({
      score: s.score,
      maxCombo: s.maxCombo,
      perfect: s.perfect,
      great: s.great,
      good: s.good,
      miss: s.miss,
      acc,
      time: Math.round(elapsed / 1000),
      mode: s.mode,
    })
    setGhostLine(GHOST_LINES.end)
    setPhase('result')
  }

  function toggleMusic() {
    setExtraField({ musicOn: !musicOn })
    if (audioRef.current) audioRef.current.musicOn = !musicOn
  }
  function toggleSfx() {
    setExtraField({ sfxOn: !sfxOn })
    if (audioRef.current) audioRef.current.sfxOn = !sfxOn
  }

  // —— 绘制 ——
  function draw(canvas, s, elapsed, speed, glitchActive) {
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    ctx.imageSmoothingEnabled = false
    // 背景
    ctx.fillStyle = '#0d0d1a'
    ctx.fillRect(0, 0, W, H)
    // 服务器机房装饰（顶部小方块）
    ctx.fillStyle = '#17172b'
    for (let x = 0; x < W; x += 40) {
      ctx.fillRect(x, 0, 20, 8)
    }
    // 轨道
    const laneW = W / 4
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(167,139,250,0.04)' : 'rgba(125,226,209,0.03)'
      ctx.fillRect(i * laneW, 0, laneW, H)
      ctx.strokeStyle = 'rgba(58,58,92,0.5)'
      ctx.strokeRect(i * laneW + 0.5, 0, laneW, H)
      // 按键标签
      ctx.fillStyle = LANE_COLORS[i]
      ctx.font = 'bold 14px Courier New, monospace'
      ctx.textAlign = 'center'
      ctx.fillText(LANE_KEYS[i], i * laneW + laneW / 2, 24)
    }
    // 判定线
    ctx.fillStyle = 'rgba(255,255,255,0.12)'
    ctx.fillRect(0, JUDGE_Y - 2, W, 20)
    ctx.strokeStyle = '#a78bfa'
    ctx.strokeRect(0, JUDGE_Y - 2, W, 20)

    // 音符
    for (const n of s.notes) {
      if (n.hit !== undefined) continue
      const y = JUDGE_Y - (n.time - elapsed) * speed
      if (y < -40 || y > H + 40) continue
      const x = n.lane * laneW + 6
      const w = laneW - 12
      const tc = TILE_TYPES[n.type]?.color || '#a78bfa'
      const h = n.type === 'long' ? Math.max(24, (n.duration * speed) / 1000) : 24
      ctx.fillStyle = tc
      ctx.fillRect(x, y - (n.type === 'long' ? h : 0), w, h || 24)
      ctx.strokeStyle = '#0d0d1a'
      ctx.lineWidth = 2
      ctx.strokeRect(x + 1, y - (n.type === 'long' ? h : 0) + 1, w - 2, (h || 24) - 2)
      if (n.type !== 'normal') {
        ctx.fillStyle = '#0d0d1a'
        ctx.font = 'bold 9px Courier New, monospace'
        ctx.textAlign = 'center'
        ctx.fillText(TILE_TYPES[n.type].label, n.lane * laneW + laneW / 2, y + 15)
      }
    }

    // 判定反馈粒子（用 glitchActive 简化）
    if (glitchActive) {
      ctx.fillStyle = 'rgba(255,107,129,0.15)'
      ctx.fillRect(0, 0, W, H)
      ctx.fillStyle = '#ff6b81'
      for (let i = 0; i < 12; i++) {
        const gx = Math.random() * W
        const gy = Math.random() * H
        ctx.fillRect(gx, gy, 4, 2)
      }
    }

    // 暂停提示
    if (s.paused) {
      ctx.fillStyle = 'rgba(13,13,26,0.8)'
      ctx.fillRect(0, 0, W, H)
      ctx.fillStyle = '#ffd166'
      ctx.font = 'bold 24px Courier New, monospace'
      ctx.textAlign = 'center'
      ctx.fillText('PAUSED', W / 2, H / 2)
      ctx.font = '12px Courier New, monospace'
      ctx.fillText('PRESS ESC TO RESUME', W / 2, H / 2 + 30)
    }
  }

  // —— 结束界面 ——
  if (phase === 'result' && result) {
    const best = (loadStats()['glitchbeat'] || {}).best || 0
    return (
      <GameShell game={game} onBack={onBack}>
        <div className="gb-result">
          <div className="gb-lost">SIGNAL LOST.</div>
          <div className="gb-lost-sub">YOUR RHYTHM HAS BEEN DISCONNECTED.</div>
          <div className="gb-stats">
            <Stat k="SCORE" v={result.score} />
            <Stat k="MAX COMBO" v={result.maxCombo} />
            <Stat k="PERFECT" v={result.perfect} />
            <Stat k="GREAT" v={result.great} />
            <Stat k="GOOD" v={result.good} />
            <Stat k="MISS" v={result.miss} />
            <Stat k="ACCURACY" v={result.acc + '%'} />
            <Stat k="TIME" v={result.time + 's'} />
            <Stat k="BEST" v={best} />
          </div>
          <div className="gb-verdict">「{verdictFor(result.acc)}」</div>
          <div className="gb-ghost">「{ghostLine}」</div>
          <div className="game-actions">
            <button className="btn primary" onClick={start}>▸ 再来一局</button>
            <button className="btn ghost" onClick={() => setPhase('menu')}>▸ 返回选单</button>
            <button className="btn ghost" onClick={onBack}>← 返回大厅</button>
          </div>
        </div>
      </GameShell>
    )
  }

  // —— 开始界面 ——
  if (phase === 'menu') {
    const best = (loadStats()['glitchbeat'] || {}).best || 0
    return (
      <GameShell game={game} onBack={onBack}>
        <div className="gb-menu">
          <div className="gb-ghost-line">「{ghostLine}」</div>
          <div className="gb-field">
            <span className="gb-label">MODE</span>
            <div className="gb-options">
              {Object.values(MODES).map((m) => (
                <button key={m.id} className={`gb-opt ${mode === m.id ? 'active' : ''}`} style={{ '--c': m.color }} onClick={() => setMode(m.id)}>
                  <span className="gb-opt-en">{m.name}</span>
                  <span className="gb-opt-cn">{m.cn}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="gb-field">
            <span className="gb-label">MUSIC</span>
            <div className="gb-options">
              {Object.values(MUSIC_STYLES).map((ms) => (
                <button key={ms.id} className={`gb-opt ${music === ms.id ? 'active' : ''}`} style={{ '--c': ms.color }} onClick={() => setMusic(ms.id)}>
                  <span className="gb-opt-en">{ms.name}</span>
                  <span className="gb-opt-cn">{ms.cn}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="gb-settings">
            <button className="gb-set" onClick={toggleMusic}>{musicOn ? '♪ MUSIC ON' : '♪ MUSIC OFF'}</button>
            <button className="gb-set" onClick={toggleSfx}>{sfxOn ? '♦ SFX ON' : '♦ SFX OFF'}</button>
            <button className="gb-set" onClick={() => setShowHelp(true)}>? HOW TO PLAY</button>
          </div>
          <button className="gb-start" onClick={start}>▸ PLAY</button>
          <div className="gb-best">BEST SCORE: {best}</div>
        </div>
      </GameShell>
    )
  }

  // —— 帮助弹窗 ——
  if (showHelp) {
    return (
      <GameShell game={game} onBack={onBack}>
        <div className="gb-help">
          <div className="gb-help-title">HOW TO PLAY</div>
          <ol className="gb-help-list">
            <li>等待方块下落到判定区域。</li>
            <li>在正确时间点击对应轨道（桌面 D/F/J/K，手机点轨道）。</li>
            <li>连续命中可以增加 COMBO。</li>
            <li>特殊方块：GLITCH（加分+故障）、BONUS（额外分）、LONG（长按）、UNKNOWN（触发节奏变化）。</li>
            <li>失误三次，游戏结束。</li>
            <li>尽可能获得更高分数。</li>
          </ol>
          <button className="btn primary" onClick={() => setShowHelp(false)}>▸ 返回</button>
        </div>
      </GameShell>
    )
  }

  // —— 游戏界面 ——
  return (
    <GameShell game={game} onBack={onBack}>
      <audio ref={musicElRef} preload="auto" />
      <div className="gb-stage">
        <div className="gb-hud">
          <span className="gb-hud-item">SCORE {hud.score}</span>
          <span className="gb-hud-item">COMBO {hud.combo}</span>
          <span className="gb-hud-item">ACC {hud.acc}%</span>
          <span className="gb-hud-item lives">{'♥'.repeat(Math.max(0, hud.lives)) || '—'}</span>
        </div>
        <div className="gb-progress">
          <div className="gb-progress-fill" style={{ width: `${hud.progress}%` }} />
        </div>
        <canvas
          ref={canvasRef}
          width={W}
          height={H}
          className="gb-canvas"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect()
            const x = (e.clientX - rect.left) / rect.width * W
            const lane = Math.floor(x / (W / 4))
            if (lane >= 0 && lane < 4) pressLane(lane)
          }}
        />
        <div className="gb-touch">
          {LANES.map((lane) => (
            <button
              key={lane}
              className="gb-touch-btn"
              style={{ '--c': LANE_COLORS[lane] }}
              onPointerDown={() => pressLane(lane)}
              onPointerUp={() => releaseLane(lane)}
              onPointerLeave={() => releaseLane(lane)}
            >
              {LANE_KEYS[lane]}
            </button>
          ))}
        </div>
        <div className="gb-tip">「{ghostLine}」</div>
      </div>
    </GameShell>
  )
}

function Stat({ k, v }) {
  return (
    <div className="gb-stat">
      <span className="gb-stat-v">{v}</span>
      <span className="gb-stat-k">{k}</span>
    </div>
  )
}
