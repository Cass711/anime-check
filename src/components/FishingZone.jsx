import { useEffect, useState } from 'react'
import { GAMES, loadStats, getFishStats, isHiddenUnlocked, unlockHidden, checkHidden, recordOpen, recordRecent, getRecent, getOpenCounts } from '../games.js'
import DoNotClick from './games/DoNotClick.jsx'
import IdleRoom from './games/IdleRoom.jsx'
import Runner404 from './games/Runner404.jsx'
import InternetArchaeology from './games/InternetArchaeology.jsx'
import PixelFishing from './PixelFishing.jsx'
import HumanOrBot from './games/HumanOrBot.jsx'
import GlitchBeat from './games/GlitchBeat.jsx'
import { COPY } from '../copy.js'
import { sfxClick, sfxUnlock } from '../sound.js'
import RedeemPanel from './RedeemPanel.jsx'

const TIPS = COPY.fishTips

function fmtTime(sec) {
  if (sec < 60) return `${sec}s`
  const m = Math.floor(sec / 60)
  const s = sec % 60
  if (m < 60) return `${m}m ${s}s`
  const h = Math.floor(m / 60)
  return `${h}h ${m % 60}m`
}

function timeAgo(ts) {
  const diff = Math.floor((Date.now() - ts) / 1000)
  if (diff < 60) return '刚刚'
  if (diff < 3600) return `${Math.floor(diff / 60)} 分钟前`
  if (diff < 86400) return `${Math.floor(diff / 3600)} 小时前`
  return `${Math.floor(diff / 86400)} 天前`
}

export default function FishingZone() {
  const [activeId, setActiveId] = useState(null)
  const [tip] = useState(() => TIPS[Math.floor(Math.random() * TIPS.length)])
  const [hidden, setHidden] = useState(isHiddenUnlocked)
  const [, forceTick] = useState(0)
  const [redeemOpen, setRedeemOpen] = useState(false)

  // 隐藏成就检查：六款游戏都玩过至少一次
  useEffect(() => {
    if (!isHiddenUnlocked() && checkHidden()) {
      unlockHidden()
      sfxUnlock()
      setHidden(true)
    }
  }, [activeId])

  const game = GAMES.find((g) => g.id === activeId)

  // 进入具体游戏（大厅与游戏页分离）
  if (game && game.status === 'ready') {
    if (game.id === 'dontclick') return <DoNotClick onBack={() => setActiveId(null)} />
    if (game.id === 'nothingtodo') return <IdleRoom onBack={() => setActiveId(null)} />
    if (game.id === 'runner404') return <Runner404 onBack={() => setActiveId(null)} />
    if (game.id === 'archaeology') return <InternetArchaeology onBack={() => setActiveId(null)} />
    if (game.id === 'pixelfish') return <PixelFishing onBack={() => setActiveId(null)} />
    if (game.id === 'humanorbot') return <HumanOrBot onBack={() => setActiveId(null)} />
    if (game.id === 'glitchbeat') return <GlitchBeat onBack={() => setActiveId(null)} />
  }

  const stats = loadStats()
  const fishStats = getFishStats()
  const openCounts = getOpenCounts()
  const recent = getRecent()

  // 按打开次数（热度）排序
  const sortedGames = [...GAMES].sort((a, b) => (openCounts[b.id] || 0) - (openCounts[a.id] || 0))

  function enterGame(id) {
    recordOpen(id)
    recordRecent(id)
    sfxClick()
    setActiveId(id)
    forceTick((n) => n + 1)
  }

  return (
    <div className="fishzone">
      <div className="window-title">
        ▦ C:\FISHING_ZONE\LOBBY\
        <button className="fz-redeem-btn" onClick={() => setRedeemOpen(true)}>
          ◈ REDEEM
        </button>
      </div>

      <div className="fz-header">
        <div className="fz-title">FISHING ZONE</div>
        <div className="fz-sub">PRODUCTIVITY NOT FOUND. ENJOY YOUR STAY.</div>
        <div className="fz-status">
          SYSTEM STATUS: <em>PROCRASTINATING.</em>
        </div>
        <div className="fz-pitch">{COPY.fishzone.pitch}</div>
        <div className="fz-intro">{COPY.fishzone.intro}</div>
      </div>

      <div className="fz-stats">
        <div className="fz-stat">
          <span className="fz-stat-v">{fishStats.totalGames}</span>
          <span className="fz-stat-k">TOTAL GAMES</span>
        </div>
        <div className="fz-stat">
          <span className="fz-stat-v">{fishStats.totalPlays}</span>
          <span className="fz-stat-k">TOTAL PLAYS</span>
        </div>
        <div className="fz-stat">
          <span className="fz-stat-v">{fishStats.achievements}</span>
          <span className="fz-stat-k">ACHIEVEMENTS</span>
        </div>
        <div className="fz-stat">
          <span className="fz-stat-v">{fmtTime(fishStats.todayTime)}</span>
          <span className="fz-stat-k">TODAY'S FISHING TIME</span>
        </div>
      </div>

      {hidden && (
        <div className="fz-hidden">
          <div className="fz-hidden-title">★ 404: HUMAN NOT FOUND</div>
          <div className="fz-hidden-text">
            Congratulations. You have successfully wasted your time. We are proud of you.
          </div>
        </div>
      )}

      {recent.length > 0 && (
        <div className="fz-recent">
          <span className="fz-recent-title">RECENTLY PLAYED</span>
          {recent.slice(0, 4).map((r) => {
            const g = GAMES.find((x) => x.id === r.id)
            if (!g) return null
            return (
              <button key={r.id} className="fz-recent-item" onClick={() => enterGame(g.id)}>
                <span className="fz-recent-icon" style={{ color: g.color }}>
                  {g.icon}
                </span>
                <span className="fz-recent-name">{g.cn}</span>
                <span className="fz-recent-time">{timeAgo(r.at)}</span>
              </button>
            )
          })}
        </div>
      )}

      <div className="fz-tip">「{tip}」</div>

      <div className="fz-grid">
        {sortedGames.map((g) => {
          const s = stats[g.id] || { best: 0, plays: 0 }
          const coming = g.status === 'coming'
          const opens = openCounts[g.id] || 0
          return (
            <button
              key={g.id}
              className={`game-card ${coming ? 'coming' : ''}`}
              style={{ '--gc': g.color }}
              onClick={() => !coming && enterGame(g.id)}
              disabled={coming}
            >
              <div className="gc-cover" style={{ background: g.color + '1f', color: g.color }}>
                <span className="gc-icon">{g.icon}</span>
              </div>
              <div className="gc-body">
                {g.file && <div className="gc-file">{g.file}</div>}
                <div className="gc-en" style={{ color: g.color }}>
                  {g.en}
                </div>
                <div className="gc-cn">{g.cn}</div>
                <div className="gc-desc">{g.desc}</div>
                <div className="gc-meta">
                  <span className="gc-type">[{g.type}]</span>
                  {!coming && (
                    <span className="gc-best">
                      {s.best > 0 ? `BEST ${s.best} · ` : ''}PLAYS {s.plays}
                    </span>
                  )}
                </div>
              </div>
              <div className="gc-play" style={coming ? undefined : { background: g.color }}>
                {coming ? 'COMING SOON' : g.button || '▶ PLAY'}
                {!coming && opens > 0 ? ` · ${opens}` : ''}
              </div>
            </button>
          )
        })}
      </div>

      <div className="fz-ach-panel">
        <div className="fz-ach-title">ACHIEVEMENTS</div>
        {GAMES.filter((g) => g.status === 'ready').map((g) => {
          const count = (stats[g.id]?.achievements || []).length
          return (
            <div className="fz-ach-row" key={g.id}>
              <span className="fz-ach-game" style={{ color: g.color }}>
                {g.en}
              </span>
              <span className="fz-ach-count">{count} 已解锁</span>
            </div>
          )
        })}
        {hidden && (
          <div className="fz-ach-row hidden">
            <span className="fz-ach-game">404: HUMAN NOT FOUND</span>
            <span className="fz-ach-count">已解锁</span>
          </div>
        )}
      </div>

      {redeemOpen && <RedeemPanel onClose={() => setRedeemOpen(false)} />}
    </div>
  )
}
