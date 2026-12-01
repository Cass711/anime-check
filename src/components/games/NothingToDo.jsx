import { useState } from 'react'
import { GAMES, recordPlay } from '../../games.js'
import GameShell from './GameShell.jsx'

const game = GAMES.find((g) => g.id === 'nothingtodo')

const MILESTONES = [
  { need: 200, text: '你赢了。奖品是：无事发生。' },
  { need: 100, text: '恭喜，你用 100 次点击证明了「无事发生」。' },
  { need: 50, text: '第 50 次确认：无事发生。' },
  { need: 25, text: '你还在点。依然无事发生。' },
  { need: 10, text: '确实无事发生。' },
  { need: 5, text: '依然无事发生。' },
  { need: 1, text: '无事发生。' },
]

export default function NothingToDo({ onBack }) {
  const [count, setCount] = useState(0)
  const [msg, setMsg] = useState('点击下面的按钮，看看会发生什么。')

  function click() {
    const n = count + 1
    setCount(n)
    let text = `第 ${n} 次点击。无事发生。`
    for (const m of MILESTONES) {
      if (n >= m.need) {
        text = m.text
        break
      }
    }
    setMsg(text)
  }

  function reset() {
    recordPlay('nothingtodo', count)
    setCount(0)
    setMsg('点击下面的按钮，看看会发生什么。')
  }

  return (
    <GameShell game={game} onBack={onBack}>
      <div className="game-stage">
        <div className="game-taunt">{msg}</div>
        <button className="ntd-btn" onClick={click}>
          DO SOMETHING
        </button>
        <div className="game-count">CLICKS: {count}</div>
        <div className="game-actions">
          <button className="btn ghost" onClick={reset}>
            ▸ 重置并记录分数
          </button>
        </div>
      </div>
    </GameShell>
  )
}
