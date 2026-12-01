import { useEffect, useRef, useState } from 'react'
import { GAMES, loadStats, recordPlay, unlockAchievement } from '../../games.js'
import HowToPlay from './HowToPlay.jsx'
import { COPY } from '../../copy.js'

const game = GAMES.find((g) => g.id === 'runner404')

const W = 800
const H = 400
const GROUND_Y = 340
const PLAYER_X = 90
const PLAYER_W = 28

// —— 皮肤（5 种） ——
const SKINS = {
  default: { name: 'DEFAULT GHOST', color: '#f4f0ff', cost: 0 },
  pink: { name: 'PINK GHOST', color: '#ff8fab', cost: 100 },
  glitch: { name: 'GLITCH GHOST', color: '#7de2d1', cost: 300 },
  cyber: { name: 'CYBER GHOST', color: '#60a5fa', cost: 500 },
  fire: { name: 'FIRE GHOST', color: '#ff7a3c', cost: 800 },
}

// —— 场景（4 种） ——
const SCENES = [
  { name: 'SERVER ROOM', bg: '#1a1a30', bg2: '#242445', grid: '#a78bfa', star: '#a78bfa' },
  { name: 'CYBER CITY', bg: '#17172b', bg2: '#202039', grid: '#ff8fab', star: '#ff8fab' },
  { name: 'BROKEN INTERNET', bg: '#1c1218', bg2: '#2a1a24', grid: '#ff6b81', star: '#ff6b81' },
  { name: 'MIDNIGHT WEB', bg: '#0a0a18', bg2: '#141428', grid: '#60a5fa', star: '#60a5fa' },
]

// —— 障碍 ——
const OBSTACLES = [
  { id: 'error', w: 36, h: 32, air: false, color: '#ff6b81' },
  { id: 'cookie', w: 26, h: 22, air: false, color: '#ffd166' },
  { id: 'file', w: 30, h: 26, air: false, color: '#a78bfa' },
  { id: 'virus', w: 26, h: 26, air: false, color: '#7de2d1' },
  { id: 'popup', w: 42, h: 28, air: true, color: '#ff8fab' },
  { id: 'wire', w: 22, h: 16, air: false, color: '#ffd166' },
  { id: 'server', w: 48, h: 36, air: false, color: '#9999b8' },
  { id: 'unknown', w: 32, h: 28, air: false, color: '#ff6b81' },
]

// —— 物品：收集物（4 种）+ 特殊道具（3 种） ——
const ITEMS = [
  { id: 'coin', type: 'collect', color: '#ffd166', label: '●', value: 1, weight: 50 },
  { id: 'frag', type: 'collect', color: '#7de2d1', label: '◇', value: 2, weight: 20 },
  { id: 'file', type: 'collect', color: '#a78bfa', label: '▤', value: 5, weight: 8 },
  { id: 'code', type: 'collect', color: '#ff8fab', label: 'GL', value: 10, weight: 2 },
  { id: 'shield', type: 'power', color: '#7de2d1', label: 'SH', effect: 'shield', weight: 8 },
  { id: 'magnet', type: 'power', color: '#60a5fa', label: 'MG', effect: 'magnet', weight: 6 },
  { id: 'slow', type: 'power', color: '#a78bfa', label: 'SL', effect: 'slow', weight: 6 },
]

const WARNINGS = [
  'WARNING: UNKNOWN ENTITY DETECTED.',
  'WHY ARE YOU RUNNING?',
  'YOUR DESTINATION DOES NOT EXIST.',
  '404: DESTINATION NOT FOUND.',
  'PLEASE STOP RESISTING DELETION.',
]

function getVerdict(score) {
  if (score <= 100) return '你甚至没能成功启动。'
  if (score <= 500) return '勉强证明了自己存在。'
  if (score <= 1000) return '系统开始注意到你了。'
  if (score <= 3000) return '异常数据，无法删除。'
  return 'ERROR: HUMAN TOO FAST.'
}

// —— 本地数据 ——
const COIN_KEY = 'runner404_coins'
const SKIN_KEY = 'runner404_skin'
const ACH_KEY = 'runner404_achievements'

function loadCoins() {
  try {
    return parseInt(localStorage.getItem(COIN_KEY) || '0', 10) || 0
  } catch {
    return 0
  }
}
function saveCoins(n) {
  localStorage.setItem(COIN_KEY, String(n))
}
function loadSkin() {
  return localStorage.getItem(SKIN_KEY) || 'default'
}
function saveSkin(s) {
  localStorage.setItem(SKIN_KEY, s)
}
function loadAch() {
  try {
    return JSON.parse(localStorage.getItem(ACH_KEY) || '[]')
  } catch {
    return []
  }
}
function unlockAch(key) {
  unlockAchievement('runner404', key)
  const a = loadAch()
  if (!a.includes(key)) {
    a.push(key)
    localStorage.setItem(ACH_KEY, JSON.stringify(a))
    return true
  }
  return false
}

function initGame() {
  return {
    time: 0,
    score: 0,
    distance: 0,
    coins: 0,
    speed: 260,
    player: { y: GROUND_Y, vy: 0, onGround: true, crouch: false, dead: false, deadT: 0 },
    obstacles: [],
    items: [],
    shield: false,
    boost: 0,
    glitch: 0,
    magnet: 0,
    slow: 0,
    milestone: 0,
    spawnT: 1.1,
    dead: false,
    anim: 0,
  }
}

function sceneFor(st) {
  if (st.distance < 2500) return SCENES[0]
  if (st.distance < 5000) return SCENES[1]
  if (st.distance < 8000) return SCENES[2]
  return SCENES[3]
}

function update(st, dt) {
  if (st.player.dead) {
    st.player.deadT += dt
    if (st.player.deadT > 0.6) st.dead = true
    return
  }

  st.time += dt
  st.speed = Math.min(620, 260 + st.time * 9) * (st.slow > 0 ? 0.5 : 1)
  st.distance += st.speed * dt
  const mult = st.boost > 0 ? 2 : 1
  st.score += st.speed * dt * 0.012 * mult
  st.anim += dt

  // 里程碑（每 1000 距离）
  const mile = Math.floor(st.distance / 1000)
  if (mile > st.milestone) {
    st.milestone = mile
  }

  // 道具计时
  if (st.boost > 0) st.boost -= dt
  if (st.glitch > 0) st.glitch -= dt
  if (st.magnet > 0) st.magnet -= dt
  if (st.slow > 0) st.slow -= dt

  // 玩家物理
  const p = st.player
  if (p.crouch && p.onGround) {
    p.y = GROUND_Y
  } else if (!p.onGround) {
    p.vy += 1500 * dt
    p.y += p.vy * dt
    if (p.y >= GROUND_Y) {
      p.y = GROUND_Y
      p.vy = 0
      p.onGround = true
    }
  }

  // 生成障碍
  st.spawnT -= dt
  if (st.spawnT <= 0) {
    spawnObstacle(st)
    const minGap = Math.max(0.55, 1.1 - st.time * 0.008)
    st.spawnT = minGap + Math.random() * minGap
  }

  // 生成道具（低概率）
  if (Math.random() < dt * 0.8) {
    spawnItem(st)
  }

  // 移动障碍
  for (const o of st.obstacles) o.x -= st.speed * dt
  st.obstacles = st.obstacles.filter((o) => o.x > -80)

  // 移动道具
  for (const it of st.items) it.x -= st.speed * dt
  st.items = st.items.filter((it) => it.x > -40)

  // 玩家 AABB
  const ph = p.crouch ? 24 : 40
  const pTop = p.y - ph
  const pA = { x: PLAYER_X, y: pTop, w: PLAYER_W, h: ph }

  // 障碍碰撞
  for (const o of st.obstacles) {
    const oy = o.air ? 258 : GROUND_Y - o.h
    if (rectHit(pA, { x: o.x, y: oy, w: o.w, h: o.h })) {
      if (st.shield) {
        st.shield = false
        st.obstacles = st.obstacles.filter((x) => x !== o)
      } else {
        p.dead = true
        p.deadT = 0
        return
      }
    }
  }

  // 道具收集（磁铁吸附收集物）
  for (const it of st.items) {
    if (st.magnet > 0 && it.type === 'collect') {
      it.x -= st.speed * dt * 2.5
    }
    const iy = it.air ? 290 : GROUND_Y - 22
    if (rectHit(pA, { x: it.x, y: iy, w: 24, h: 24 })) {
      applyItem(st, it)
      it.dead = true
    }
  }
  st.items = st.items.filter((it) => !it.dead)
}

function spawnObstacle(st) {
  const type = OBSTACLES[Math.floor(Math.random() * OBSTACLES.length)]
  // 后期更容易出复杂组合
  st.obstacles.push({ ...type, x: W + 40 })
}

function spawnItem(st) {
  const total = ITEMS.reduce((s, it) => s + it.weight, 0)
  let r = Math.random() * total
  let type = ITEMS[0]
  for (const it of ITEMS) {
    r -= it.weight
    if (r <= 0) {
      type = it
      break
    }
  }
  st.items.push({ ...type, x: W + 40, air: Math.random() < 0.3 })
}

function applyItem(st, it) {
  if (it.type === 'collect') {
    st.coins += it.value || 1
  } else if (it.effect === 'shield') {
    st.shield = true
  } else if (it.effect === 'magnet') {
    st.magnet = 3
  } else if (it.effect === 'slow') {
    st.slow = 2
  }
}

function rectHit(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y
}

// —— 绘制 ——
function draw(canvas, st, skinId) {
  const ctx = canvas.getContext('2d')
  const sc = sceneFor(st)
  const skin = SKINS[skinId] || SKINS.default

  // 背景
  ctx.fillStyle = sc.bg
  ctx.fillRect(0, 0, W, H)
  // 网格
  ctx.strokeStyle = sc.grid + '22'
  ctx.lineWidth = 1
  for (let gx = 0; gx < W; gx += 40) {
    ctx.beginPath()
    ctx.moveTo(gx - (st.distance % 40), 0)
    ctx.lineTo(gx - (st.distance % 40), H)
    ctx.stroke()
  }
  // 星星
  ctx.fillStyle = sc.star + '44'
  for (let i = 0; i < 20; i++) {
    const sx = (i * 97 - st.distance * 0.3) % W
    const sy = (i * 53) % (GROUND_Y - 40)
    ctx.fillRect((sx + W) % W, sy, 2, 2)
  }

  // 地面
  ctx.fillStyle = '#0d0d1a'
  ctx.fillRect(0, GROUND_Y, W, H - GROUND_Y)
  ctx.fillStyle = sc.grid + '66'
  ctx.fillRect(0, GROUND_Y, W, 2)

  // 障碍
  for (const o of st.obstacles) drawObstacle(ctx, o)

  // 道具
  for (const it of st.items) drawItem(ctx, it)

  // 玩家
  drawGhost(ctx, st.player, skin.color, st)

  // glitch 效果
  if (st.glitch > 0) {
    ctx.fillStyle = 'rgba(167,139,250,' + (Math.random() * 0.15) + ')'
    for (let i = 0; i < 6; i++) {
      const gy = Math.random() * H
      const gh = 2 + Math.random() * 8
      ctx.fillRect(Math.random() * W, gy, Math.random() * 200, gh)
    }
  }

  // HUD
  ctx.fillStyle = '#f4f0ff'
  ctx.font = 'bold 18px "Courier New", monospace'
  ctx.fillText('SCORE ' + Math.floor(st.score), 14, 28)
  ctx.fillText('◈ ' + st.coins, 14, 52)
  if (st.shield) {
    ctx.fillStyle = '#7de2d1'
    ctx.fillText('SHIELD', W - 110, 28)
  }
  if (st.magnet > 0) {
    ctx.fillStyle = '#60a5fa'
    ctx.fillText('MAGNET', W - 110, 52)
  }
  if (st.slow > 0) {
    ctx.fillStyle = '#a78bfa'
    ctx.fillText('SLOW', W - 190, 28)
  }
  if (st.milestone > 0) {
    ctx.fillStyle = '#ffd166'
    ctx.fillText('MILE ' + st.milestone + '000', W / 2 - 44, 28)
  }
  ctx.fillStyle = sc.star + '88'
  ctx.font = '11px "Courier New", monospace'
  ctx.fillText(sc.name, W - 150, H - 14)
}

function drawObstacle(ctx, o) {
  const y = o.air ? 258 : GROUND_Y - o.h
  ctx.fillStyle = o.color
  ctx.fillRect(o.x, y, o.w, o.h)
  ctx.fillStyle = '#0d0d1a'
  ctx.fillRect(o.x + 2, y + 2, o.w - 4, o.h - 4)
  ctx.fillStyle = o.color
  // 内部装饰
  if (o.id === 'error') {
    ctx.fillText('404', o.x + 5, y + 20)
  } else if (o.id === 'cookie') {
    ctx.fillRect(o.x + 6, y + 8, 4, 4)
    ctx.fillRect(o.x + 14, y + 12, 4, 4)
  } else if (o.id === 'file') {
    ctx.fillRect(o.x + 6, y + 6, o.w - 12, 3)
    ctx.fillRect(o.x + 6, y + 12, o.w - 16, 3)
  } else if (o.id === 'virus') {
    ctx.font = '16px monospace'
    ctx.fillText('✕', o.x + 6, y + 19)
  } else if (o.id === 'popup') {
    ctx.fillRect(o.x + 6, y + 8, o.w - 12, 14)
  } else if (o.id === 'wire') {
    for (let i = 0; i < o.w; i += 5) ctx.fillRect(o.x + i, y + 8 + (i % 2 ? 4 : 0), 3, 3)
  } else if (o.id === 'server') {
    for (let i = 0; i < 3; i++) ctx.fillRect(o.x + 4, y + 5 + i * 10, o.w - 8, 6)
  } else if (o.id === 'unknown') {
    ctx.font = '20px monospace'
    ctx.fillText('?', o.x + 8, y + 22)
  }
}

function drawItem(ctx, it) {
  const y = it.air ? 290 : GROUND_Y - 22
  ctx.fillStyle = it.color
  if (it.type === 'collect') {
    ctx.fillRect(it.x + 6, y + 4, 8, 12)
    ctx.fillRect(it.x + 4, y + 6, 12, 8)
  } else {
    ctx.fillRect(it.x, y, 20, 20)
    ctx.fillStyle = '#0d0d1a'
    ctx.font = 'bold 10px monospace'
    ctx.fillText(it.label, it.x + 2, y + 14)
  }
}

function drawGhost(ctx, p, color, st) {
  const size = 32
  const px = size / 8
  let x = PLAYER_X
  let y = p.y - (p.crouch ? 24 : 40)
  let w = size
  let h = p.crouch ? 24 : 40

  if (p.dead) {
    // 死亡：变暗 + 躺平
    ctx.globalAlpha = 0.6
    ctx.fillStyle = color
    ctx.fillRect(x, p.y - 16, w, 16)
    ctx.globalAlpha = 1
    return
  }

  // 跳跃拉伸 / 奔跑上下浮动
  if (!p.onGround) {
    y -= 2
    h += 2
  } else if (!p.crouch) {
    y += Math.sin(st.anim * 14) * 1.5
  }

  ctx.fillStyle = color
  // 身体（圆顶）
  ctx.fillRect(x + px * 2, y, px * 4, px * 2)
  ctx.fillRect(x, y + px * 2, px * 8, px * 3)
  ctx.fillRect(x + px, y + px * 5, px * 6, px * 1)
  // 底部波浪
  if (!p.crouch) {
    ctx.fillRect(x, y + px * 6, px * 2, px * 1)
    ctx.fillRect(x + px * 3, y + px * 6, px * 2, px * 1)
    ctx.fillRect(x + px * 6, y + px * 6, px * 2, px * 1)
  }
  // 眼睛
  ctx.fillStyle = '#0d0d1a'
  ctx.fillRect(x + px * 2, y + px * 3, px * 1.2, px * 1.4)
  ctx.fillRect(x + px * 5, y + px * 3, px * 1.2, px * 1.4)
}

export default function Runner404({ onBack }) {
  const canvasRef = useRef(null)
  const [phase, setPhase] = useState('menu')
  const [result, setResult] = useState(null)
  const [coins, setCoins] = useState(loadCoins)
  const [skin, setSkin] = useState(loadSkin)
  const [best, setBest] = useState(() => loadStats()['runner404']?.best || 0)
  const [warning, setWarning] = useState(null)
  const stateRef = useRef(null)
  const pausedRef = useRef(false)

  useEffect(() => {
    if (phase !== 'playing') return
    let raf
    let last = performance.now()
    let warnT = 3

    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const st = stateRef.current
      if (!st) return

      if (pausedRef.current) {
        last = now
        raf = requestAnimationFrame(loop)
        return
      }

      update(st, dt)

      warnT -= dt
      if (warnT <= 0) {
        setWarning(WARNINGS[Math.floor(Math.random() * WARNINGS.length)])
        warnT = 6 + Math.random() * 4
        setTimeout(() => setWarning(null), 2000)
      }

      if (canvasRef.current) draw(canvasRef.current, st, skin)

      if (st.dead) {
        const res = {
          score: Math.floor(st.score),
          distance: Math.floor(st.distance),
          coins: st.coins,
        }
        recordPlay('runner404', res.score)
        // 成就
        unlockAch('first_run')
        if (st.time >= 60) unlockAch('survivor')
        if (res.score >= 3000) unlockAch('undeletable')
        // 累计金币
        const newCoins = loadCoins() + st.coins
        saveCoins(newCoins)
        setCoins(newCoins)
        setBest(loadStats()['runner404']?.best || 0)
        setResult(res)
        setPhase('dead')
        return
      }

      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [phase, skin])

  // 键盘
  useEffect(() => {
    function down(e) {
      const st = stateRef.current
      if (!st || phase !== 'playing') return
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault()
        jump(st)
      } else if (e.code === 'ArrowDown') {
        e.preventDefault()
        st.player.crouch = true
      }
    }
    function up(e) {
      const st = stateRef.current
      if (!st) return
      if (e.code === 'ArrowDown') st.player.crouch = false
    }
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
    }
  }, [phase])

  // 失焦暂停
  useEffect(() => {
    function onBlur() {
      pausedRef.current = true
    }
    function onFocus() {
      pausedRef.current = false
    }
    window.addEventListener('blur', onBlur)
    window.addEventListener('focus', onFocus)
    return () => {
      window.removeEventListener('blur', onBlur)
      window.removeEventListener('focus', onFocus)
    }
  }, [])

  function jump(st) {
    if (st.player.onGround && !st.player.crouch) {
      st.player.onGround = false
      st.player.vy = -620
    }
  }

  function start() {
    stateRef.current = initGame()
    setWarning(null)
    setPhase('playing')
  }

  function chooseSkin(id) {
    if (SKINS[id].cost > coins) return
    setSkin(id)
    saveSkin(id)
  }

  return (
    <div className="runner">
      {phase === 'menu' && (
        <div className="runner-menu">
          <div className="runner-title">
            <span className="runner-title-en" style={{ color: game.color }}>404 RUNNER</span>
            <span className="runner-title-cn">逃离错误服务器</span>
            <span className="runner-sub">RUN. DON’T GET DELETED.</span>
          </div>

          <HowToPlay rules={COPY.games.runner404.rules} />

          <div className="runner-skins">
            <span className="runner-label">SELECT GHOST</span>
            <div className="runner-skin-list">
              {Object.entries(SKINS).map(([id, s]) => {
                const owned = coins >= s.cost
                return (
                  <button
                    key={id}
                    className={`runner-skin ${skin === id ? 'active' : ''} ${!owned ? 'locked' : ''}`}
                    onClick={() => chooseSkin(id)}
                  >
                    <span className="runner-skin-dot" style={{ background: s.color }} />
                    <span className="runner-skin-name">{s.name}</span>
                    <span className="runner-skin-cost">{s.cost === 0 ? 'FREE' : `◈ ${s.cost}`}</span>
                  </button>
                )
              })}
            </div>
            <div className="runner-coins">◈ 金币：{coins}</div>
          </div>

          <button className="runner-play" onClick={start}>▶ START</button>
          <div className="runner-help">
            SPACE / ↑ / 点击 = 跳跃 · ↓ = 下蹲 · 移动端点击跳跃
          </div>
        </div>
      )}

      {phase !== 'menu' && (
        <div className="runner-stage">
          <div className="runner-hud">
            <button className="back-link" onClick={onBack}>← 大厅</button>
            <span className="runner-hud-item">BEST {best}</span>
          </div>
          <canvas ref={canvasRef} width={W} height={H} className="runner-canvas" onPointerDown={() => phase === 'playing' && jump(stateRef.current)} />
          {warning && phase === 'playing' && <div className="runner-warning">{warning}</div>}
          <button
            className="runner-crouch"
            onPointerDown={() => { const st = stateRef.current; if (st) st.player.crouch = true }}
            onPointerUp={() => { const st = stateRef.current; if (st) st.player.crouch = false }}
            onPointerLeave={() => { const st = stateRef.current; if (st) st.player.crouch = false }}
          >
            ↓ 下蹲
          </button>

          {phase === 'dead' && result && (
            <div className="runner-overlay">
              <div className="runner-over-box">
                <div className="runner-go">GAME OVER</div>
                <div className="runner-go-sub">YOUR DATA HAS BEEN DELETED.</div>
                <div className="runner-stats">
                  <div className="runner-stat"><span>SCORE</span><b>{result.score}</b></div>
                  <div className="runner-stat"><span>BEST</span><b>{best}</b></div>
                  <div className="runner-stat"><span>DISTANCE</span><b>{result.distance}</b></div>
                  <div className="runner-stat"><span>DATA COINS</span><b>◈ {result.coins}</b></div>
                </div>
                <div className="runner-verdict">{getVerdict(result.score)}</div>
                <div className="runner-actions">
                  <button className="runner-play" onClick={start}>↻ RESTART</button>
                  <button className="btn ghost" onClick={onBack}>← BACK TO FISHING ZONE</button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
