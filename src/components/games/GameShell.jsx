import { useEffect, useRef } from 'react'
import { loadStats, recordFishingTime } from '../../games.js'
import HowToPlay from './HowToPlay.jsx'

// 游戏页面统一外壳：返回大厅 + 游戏标题 + 本地分数 + 摸鱼计时 + 规则说明
export default function GameShell({ game, onBack, rules, children }) {
  const stats = loadStats()[game.id] || { best: 0, plays: 0 }
  const startRef = useRef(Date.now())

  // 进入游戏开始计时，离开时记录本次摸鱼时长
  useEffect(() => {
    startRef.current = Date.now()
    return () => {
      const sec = Math.floor((Date.now() - startRef.current) / 1000)
      recordFishingTime(sec)
    }
  }, [game.id])

  // 防误触返回
  function handleBack() {
    if (window.confirm('确定要返回摸鱼大厅吗？')) {
      onBack()
    }
  }

  return (
    <div className="game-shell">
      <div className="game-top">
        <button className="back-link" onClick={handleBack}>
          ← BACK TO FISHING ZONE
        </button>
        <div className="game-top-right">
          <span className="game-stat">BEST {stats.best || 0}</span>
          <span className="game-stat">PLAYS {stats.plays || 0}</span>
        </div>
      </div>
      <div className="game-title">
        <span className="game-title-en" style={{ color: game.color }}>
          {game.en}
        </span>
        <span className="game-title-cn">{game.cn}</span>
      </div>
      <HowToPlay rules={rules} />
      {children}
    </div>
  )
}
