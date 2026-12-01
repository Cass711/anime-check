import { useEffect, useRef, useState } from 'react'
import {
  FISHES,
  ZONES,
  RODS,
  BAITS,
  ACHIEVEMENTS,
  loadSave,
  saveGame,
  pickFish,
  catchWindow,
  getZone,
  getRod,
  getBait,
  collectedCount,
  rarityOf,
  rollEvent,
} from '../fishGame.js'
import HowToPlay from './games/HowToPlay.jsx'
import { COPY } from '../copy.js'

export default function PixelFishing({ onBack }) {
  const [save, setSave] = useState(loadSave)
  const [view, setView] = useState('fish')
  const [phase, setPhase] = useState('idle') // idle | casting | waiting | bite | caught | escaped
  const [fish, setFish] = useState(null)
  const [biteLeft, setBiteLeft] = useState(0)
  const [biteTotal, setBiteTotal] = useState(1)
  const [toast, setToast] = useState('')
  const timers = useRef([])

  const zone = getZone(save.zone)
  const rod = getRod(save.rod)
  const collected = collectedCount(save.collection)

  function persist(next) {
    setSave(next)
    saveGame(next)
  }
  function clearTimers() {
    timers.current.forEach((t) => {
      clearTimeout(t)
      clearInterval(t)
    })
    timers.current = []
  }

  function unlockNew(next) {
    const newly = []
    const unlock = (id) => {
      if (!next.achievements.includes(id)) {
        next.achievements = [...next.achievements, id]
        newly.push(id)
      }
    }
    if (collectedCount(next.collection) >= 1) unlock('first')
    if (collectedCount(next.collection) >= 10) unlock('collector')
    if (next.zone === 'abyss') unlock('abyss')
    const anomalyAll = FISHES.filter((f) => f.rarity === 'ANOMALY').every((f) => (next.collection[f.id] || 0) > 0)
    if (anomalyAll) unlock('anomaly')
    if (next.consecutiveFails >= 5) unlock('unlucky')
    return newly
  }

  function flashAchievements(newly) {
    if (newly.length) {
      const a = ACHIEVEMENTS.find((x) => x.id === newly[newly.length - 1])
      if (a) setToast(`★ 成就解锁：${a.zh}`)
    }
  }

  function throwRod() {
    if (phase !== 'idle') return
    setToast('')
    setPhase('casting')
    clearTimers()
    // 随机事件
    const ev = rollEvent()
    if (ev) setToast(`${ev.icon} ${ev.name}：${ev.desc}`)
    timers.current.push(
      setTimeout(() => {
        setPhase('waiting')
        timers.current.push(setTimeout(triggerBite, 1000 + Math.random() * 2500))
      }, 900),
    )
  }

  function triggerBite() {
    const f = pickFish(save.zone, save.rod, save.bait, save.consecutiveFails)
    const win = catchWindow(f, save.rod)
    setFish(f)
    setPhase('bite')
    setBiteTotal(win)
    setBiteLeft(win)
    const start = Date.now()
    const iv = setInterval(() => {
      const left = win - (Date.now() - start) / 1000
      if (left <= 0) {
        clearInterval(iv)
        escape()
      } else {
        setBiteLeft(left)
      }
    }, 50)
    timers.current.push(iv)
  }

  function reelIn() {
    clearTimers()
    const next = {
      ...save,
      coins: save.coins + fish.coin,
      casts: save.casts + 1,
      consecutiveFails: 0,
      collection: { ...save.collection, [fish.id]: (save.collection[fish.id] || 0) + 1 },
    }
    const newly = unlockNew(next)
    persist(next)
    setPhase('caught')
    flashAchievements(newly)
  }

  function escape() {
    clearTimers()
    const next = { ...save, casts: save.casts + 1, consecutiveFails: save.consecutiveFails + 1 }
    const newly = unlockNew(next)
    persist(next)
    setFish(null)
    setPhase('escaped')
    flashAchievements(newly)
  }

  function backToIdle() {
    clearTimers()
    setPhase('idle')
    setFish(null)
    setToast('')
  }

  function selectZone(z) {
    if (collected < z.unlock) return
    persist({ ...save, zone: z.id })
  }

  function buyRod(r) {
    if (save.coins < r.cost || save.rod === r.id) return
    persist({ ...save, coins: save.coins - r.cost, rod: r.id })
  }

  function buyBait(b) {
    if (save.coins < b.cost) return
    persist({ ...save, coins: save.coins - b.cost, bait: b.id })
  }

  useEffect(() => () => clearTimers(), [])

  return (
    <div className="pf">
      <div className="game-top">
        <button className="back-link" onClick={onBack}>
          ← 返回大厅
        </button>
        <div className="game-top-right">
          <span className="game-stat">🪙 {save.coins}</span>
          <span className="game-stat">
            ▤ {collected}/{FISHES.length}
          </span>
          <span className="game-stat">{rod.en}</span>
          <span className="game-stat">{zone.en}</span>
        </div>
      </div>

      <div className="game-title">
        <span className="game-title-en">PIXEL FISHING</span>
        <span className="game-title-cn">像素钓鱼 · CATCH SOMETHING. MAYBE YOURSELF.</span>
      </div>

      <HowToPlay rules={COPY.games.pixelfish.rules} />

      <div className="pf-tabs">
        {[
          ['fish', 'FISH'],
          ['collection', 'COLLECTION'],
          ['zones', 'ZONES'],
          ['rods', 'RODS'],
          ['baits', 'BAITS'],
          ['achievements', 'ACHIEVE'],
        ].map(([v, label]) => (
          <button key={v} className={`pf-tab ${view === v ? 'active' : ''}`} onClick={() => setView(v)}>
            {label}
          </button>
        ))}
      </div>

      {view === 'fish' && (
        <FishView
          phase={phase}
          fish={fish}
          biteLeft={biteLeft}
          biteTotal={biteTotal}
          zone={zone}
          toast={toast}
          pity={save.consecutiveFails}
          onThrow={throwRod}
          onReel={reelIn}
          onAgain={backToIdle}
        />
      )}
      {view === 'collection' && <CollectionView collection={save.collection} />}
      {view === 'zones' && <ZonesView collected={collected} zoneId={save.zone} onSelect={selectZone} />}
      {view === 'rods' && <RodsView coins={save.coins} rodId={save.rod} onBuy={buyRod} />}
      {view === 'baits' && <BaitsView coins={save.coins} baitId={save.bait} onBuy={buyBait} />}
      {view === 'achievements' && <AchieveView unlocked={save.achievements} />}
    </div>
  )
}

function FishView({ phase, fish, biteLeft, biteTotal, zone, toast, pity, onThrow, onReel, onAgain }) {
  const pct = Math.max(0, Math.min(100, (biteLeft / biteTotal) * 100))
  return (
    <div className="pf-stage">
      <div className="pf-scene" style={{ '--sky': zone.sky }}>
        <div className="pf-stars">✦ ✧ ✦ ✧ ✦ ✧</div>
        <div className="pf-moon" />
        <div className="pf-cloud pf-cloud-1" />
        <div className="pf-cloud pf-cloud-2" />
        <div className="pf-sea">
          <div className="pf-sea-glint" />
          <div className="pf-sea-glint g2" />
        </div>
        <div className="pf-fisher">🎣</div>
        <div className={`pf-bobber ${phase}`}>●</div>
        {phase === 'bite' && <div className="pf-bite">!</div>}
      </div>

      <div className="pf-hud">
        {toast && <div className="game-achievement">{toast}</div>}

        {phase === 'idle' && (
          <div className="pf-idle">
            <p className="game-taunt">CATCH SOMETHING. MAYBE YOURSELF.</p>
            {pity >= 10 && (
              <p className="pf-pity">◈ 保底生效：连续 {pity} 次未钓到稀有，稀有概率提升中</p>
            )}
            <button className="pf-throw-btn" onClick={onThrow}>
              THROW ▸
            </button>
          </div>
        )}

        {(phase === 'casting' || phase === 'waiting') && (
          <p className="game-taunt">{phase === 'casting' ? 'CASTING…' : 'WAITING FOR A BITE…'}</p>
        )}

        {phase === 'bite' && (
          <div className="pf-bite-box">
            <p className="game-taunt warn">! A BITE !</p>
            <div className="pf-timer-track">
              <div className="pf-timer-fill" style={{ width: `${pct}%` }} />
            </div>
            <button className="pf-reel-btn" onClick={onReel}>
              REEL IN ▸
            </button>
          </div>
        )}

        {phase === 'caught' && fish && (
          <div className="pf-catch" style={{ '--rc': rarityOf(fish).color }}>
            <div className="pf-catch-emoji">{fish.emoji}</div>
            <div className="pf-catch-rarity" style={{ color: rarityOf(fish).color }}>
              {rarityOf(fish).label}
            </div>
            <div className="pf-catch-name">{fish.name}</div>
            <div className="pf-catch-en">{fish.en}</div>
            <div className="pf-catch-desc">{fish.desc}</div>
            <div className="pf-catch-coin">+{fish.coin} 🪙</div>
            <button className="btn primary" onClick={onAgain}>
              继续钓鱼 ▸
            </button>
          </div>
        )}

        {phase === 'escaped' && (
          <div className="pf-escaped">
            <p className="game-taunt danger">THE FISH ESCAPED.</p>
            <button className="btn primary" onClick={onAgain}>
              再试一次 ▸
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

function CollectionView({ collection }) {
  return (
    <div className="pf-panel">
      <div className="pf-panel-title">COLLECTION · 图鉴</div>
      <div className="pf-grid-list">
        {FISHES.map((f) => {
          const n = collection[f.id] || 0
          const caught = n > 0
          const rc = rarityOf(f).color
          return (
            <div key={f.id} className={`pf-fish-card ${caught ? '' : 'unknown'}`} style={{ '--rc': rc }}>
              <div className="pfc-emoji">{caught ? f.emoji : '?'}</div>
              <div className="pfc-rarity" style={{ color: rc }}>
                {caught ? rarityOf(f).label : 'UNKNOWN'}
              </div>
              <div className="pfc-name">{caught ? f.name : '？？？'}</div>
              <div className="pfc-en">{caught ? f.en : 'UNKNOWN'}</div>
              {caught && <div className="pfc-count">×{n}</div>}
            </div>
          )
        })}
      </div>
    </div>
  )
}

function ZonesView({ collected, zoneId, onSelect }) {
  return (
    <div className="pf-panel">
      <div className="pf-panel-title">ZONES · 海域</div>
      <div className="pf-zone-list">
        {ZONES.map((z) => {
          const locked = collected < z.unlock
          const active = zoneId === z.id
          return (
            <button
              key={z.id}
              className={`pf-zone-card ${locked ? 'locked' : ''} ${active ? 'active' : ''}`}
              style={{ '--zc': z.sky }}
              onClick={() => onSelect(z)}
              disabled={locked}
            >
              <div className="pzc-name">{z.en}</div>
              <div className="pzc-zh">{z.zh}</div>
              <div className="pzc-desc">{z.desc}</div>
              <div className="pzc-status">{locked ? `🔒 需收集 ${z.unlock} 种` : active ? '▶ 当前海域' : '前往'}</div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

function RodsView({ coins, rodId, onBuy }) {
  return (
    <div className="pf-panel">
      <div className="pf-panel-title">RODS · 鱼竿（金币 {coins}）</div>
      <div className="pf-zone-list">
        {RODS.map((r) => {
          const owned = rodId === r.id
          const afford = coins >= r.cost
          return (
            <div key={r.id} className={`pf-rod-card ${owned ? 'owned' : ''}`}>
              <div className="prc-name">
                {r.name} <span className="prc-en">[{r.en}]</span>
              </div>
              <div className="prc-desc">{r.desc}</div>
              <div className="prc-bonus">
                RARE+ {r.rareBonus > 0 ? `↑${Math.round(r.rareBonus * 100)}%` : '—'} · EASE {r.easeBonus > 0 ? `+${r.easeBonus}s` : '—'}
              </div>
              <button className="btn primary" onClick={() => onBuy(r)} disabled={owned || !afford || r.cost === 0}>
                {owned ? '使用中' : r.cost === 0 ? '初始鱼竿' : `升级 ${r.cost} 🪙`}
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function BaitsView({ coins, baitId, onBuy }) {
  return (
    <div className="pf-panel">
      <div className="pf-panel-title">BAITS · 鱼饵（金币 {coins}）</div>
      <div className="pf-zone-list">
        {BAITS.map((b) => {
          const using = baitId === b.id
          const afford = coins >= b.cost
          return (
            <div key={b.id} className={`pf-rod-card ${using ? 'owned' : ''}`}>
              <div className="prc-name">
                {b.name} <span className="prc-en">[{b.en}]</span>
              </div>
              <div className="prc-desc">{b.desc}</div>
              <div className="prc-bonus">
                RARE ×{b.rareMult} · SPECIAL ×{b.specialMult} · ANOMALY ×{b.anomalyMult}
              </div>
              <button className="btn primary" onClick={() => onBuy(b)} disabled={using || !afford || b.cost === 0}>
                {using ? '使用中' : b.cost === 0 ? '无需鱼饵' : `购买 ${b.cost} 🪙`}
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function AchieveView({ unlocked }) {
  return (
    <div className="pf-panel">
      <div className="pf-panel-title">ACHIEVEMENTS · 成就</div>
      <div className="pf-zone-list">
        {ACHIEVEMENTS.map((a) => {
          const got = unlocked.includes(a.id)
          return (
            <div key={a.id} className={`pf-ach-card ${got ? 'got' : ''}`}>
              <div className="pac-mark">{got ? '★' : '☆'}</div>
              <div>
                <div className="pac-en">{a.en}</div>
                <div className="pac-zh">{a.zh}</div>
                <div className="pac-desc">{a.desc}</div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
