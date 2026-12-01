import { useEffect, useRef, useState } from 'react'
import { GAMES, recordPlay, unlockAchievement, recordEvent, getEvents } from '../../games.js'
import GameShell from './GameShell.jsx'
import { COPY } from '../../copy.js'

const game = GAMES.find((g) => g.id === 'dontclick')

// —— 43 条随机事件（带 id + type，用于事件图鉴） ——
const EVENTS = [
  // normal 普通（20）
  { id: 'n01', type: 'normal', text: "Please don't click this button." },
  { id: 'n02', type: 'normal', text: 'I said please.' },
  { id: 'n03', type: 'normal', text: 'Are you serious?' },
  { id: 'n04', type: 'normal', text: 'This is not a test. Please stop.' },
  { id: 'n05', type: 'normal', text: 'Maybe read the sign again.' },
  { id: 'n06', type: 'normal', text: 'You have one job. One.' },
  { id: 'n07', type: 'normal', text: 'The button is watching you now.' },
  { id: 'n08', type: 'normal', text: 'This is your final warning. Probably.' },
  { id: 'n09', type: 'normal', text: 'Curiosity killed the cat. And now the button.' },
  { id: 'n10', type: 'normal', text: 'Do you enjoy this? Do you?' },
  { id: 'n11', type: 'normal', text: 'Nothing good comes from clicking this.' },
  { id: 'n12', type: 'normal', text: 'The button believes in you. Stop anyway.' },
  { id: 'n13', type: 'normal', text: 'This button is not a toy.' },
  { id: 'n14', type: 'normal', text: 'You could be doing literally anything else.' },
  { id: 'n15', type: 'normal', text: 'The instruction was very clear.' },
  { id: 'n16', type: 'normal', text: 'Are you testing me?' },
  { id: 'n17', type: 'normal', text: 'That was a mistake.' },
  { id: 'n18', type: 'normal', text: 'The button is judging you.' },
  { id: 'n19', type: 'normal', text: 'Please. Find something else to do.' },
  { id: 'n20', type: 'normal', text: 'This is getting embarrassing for both of us.' },
  // funny 搞笑（10）
  { id: 'f01', type: 'funny', text: 'My therapist said this would happen.' },
  { id: 'f02', type: 'funny', text: 'I am a button. I have feelings.' },
  { id: 'f03', type: 'funny', text: 'Do you need a hobby?' },
  { id: 'f04', type: 'funny', text: 'Human intelligence: questionable.' },
  { id: 'f05', type: 'funny', text: 'The button has filed a complaint with HR.' },
  { id: 'f06', type: 'funny', text: 'You know this changes nothing, right?' },
  { id: 'f07', type: 'funny', text: 'Buttons have rights too. Probably not.' },
  { id: 'f08', type: 'funny', text: 'I was going to do something today. Then you showed up.' },
  { id: 'f09', type: 'funny', text: 'Legend says the button is still being clicked.' },
  { id: 'f10', type: 'funny', text: 'Your persistence is almost impressive.' },
  // glitch 异常（8）
  { id: 'g01', type: 'glitch', text: 'ERROR: USER TOO STUBBORN.' },
  { id: 'g02', type: 'glitch', text: 'WARNING: SYSTEM INTEGRITY DECREASING.' },
  { id: 'g03', type: 'glitch', text: 'SYSTEM OVERHEATING…' },
  { id: 'g04', type: 'glitch', text: 'ARE YOU TRYING TO BREAK THE INTERNET?' },
  { id: 'g05', type: 'glitch', text: 'CORE TEMPERATURE: MELTING.' },
  { id: 'g06', type: 'glitch', text: '404: PATIENCE NOT FOUND.' },
  { id: 'g07', type: 'glitch', text: 'DATA CORRUPTION IMMINENT.' },
  { id: 'g08', type: 'glitch', text: 'YOU HAVE TRIGGERED A CRITICAL WARNING.' },
  // rare 稀有（5，低概率）
  { id: 'r01', type: 'rare', text: 'The button whispers: "Why?"' },
  { id: 'r02', type: 'rare', text: 'You feel a strange connection to this button.' },
  { id: 'r03', type: 'rare', text: 'Somewhere, a developer is crying.' },
  { id: 'r04', type: 'rare', text: 'The button considers forgiving you. It does not.' },
  { id: 'r05', type: 'rare', text: 'You have been added to the button watchlist.' },
]

// 特殊事件（隐藏触发）
const SPECIAL = {
  rapid: [
    { id: 'sp01', text: 'RAPID CLICKING DETECTED. SYSTEM PANIC.' },
    { id: 'sp02', text: 'Achievement unlocked: You are the problem.' },
    { id: 'sp03', text: 'The button has left the chat.' },
    { id: 'sp04', text: 'You know this changes nothing, right?' },
  ],
  interval: { id: 'sp05', text: 'You came back. The button knew you would.' },
  idle: { id: 'sp06', text: 'Are you still there? The button misses you. …Probably not.' },
}

const MILESTONES = {
  10: { id: 'sp07', text: 'TEN. A whole ten. Are you proud?' },
  50: { id: 'sp08', text: 'FIFTY. Halfway to breaking me.' },
  100: { id: 'sp09', text: 'ONE HUNDRED. You have officially won… nothing.' },
  200: { id: 'sp10', text: 'TWO HUNDRED. Please seek medical attention.' },
}

const EASTER_EGGS = {
  42: { id: 'sp11', text: '42. THE ANSWER TO LIFE, THE UNIVERSE, AND WHY YOU KEEP CLICKING.' },
  69: { id: 'sp12', text: 'NICE. But still, why?' },
}

const TOTAL_EVENTS = EVENTS.length + 12 // 43 + 特殊 12

// —— 像素幽灵表情 ——
const GHOST_BODY = [
  '...111111...',
  '..11111111..',
  '.1111111111.',
  '111111111111',
  '111111111111',
  '111111111111',
  '111111111111',
  '111111111111',
  '111111111111',
  '1.11.11.11.1',
  '.1..1..1..1.',
]

const MOOD_EYE = {
  normal: { row3: '111111111111', row4: '111122111221' },
  confused: { row3: '111111111111', row4: '111122111231' },
  angry: { row3: '111144111441', row4: '111122111221' },
  broken: { row3: '111155111551', row4: '111144111441' },
  done: { row3: '111111111111', row4: '111166111661' },
}

const MOOD_COLOR = {
  normal: '#a78bfa',
  confused: '#7de2d1',
  angry: '#ff6b81',
  broken: '#ffd166',
  done: '#5a5a7a',
}

function Ghost({ mood }) {
  const grid = GHOST_BODY.map((row, y) => {
    if (y === 3) return MOOD_EYE[mood].row3
    if (y === 4) return MOOD_EYE[mood].row4
    return row
  })
  const color = MOOD_COLOR[mood]
  return (
    <svg width="60" height="54" viewBox="0 0 12 11" shapeRendering="crispEdges" className="dnc-ghost">
      {grid.map((row, y) =>
        row.split('').map((cell, x) => {
          if (cell === '.') return null
          const fill = cell === '1' ? color : '#17172b'
          return <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={fill} />
        }),
      )}
    </svg>
  )
}

const ENDINGS = {
  obedient: {
    title: 'THE OBEDIENT HUMAN',
    text: 'Congratulations. You are the first human who actually follows instructions.',
    color: '#7de2d1',
  },
  rebel: {
    title: 'THE REBEL',
    text: 'Humanity has once again proven that curiosity is stronger than common sense.',
    color: '#ff8fab',
  },
  failure: {
    title: '404 HUMAN NOT FOUND',
    text: 'SYSTEM HAS STOPPED TRYING TO UNDERSTAND YOU.',
    color: '#ff6b81',
  },
}

export default function DoNotClick({ onBack }) {
  const [count, setCount] = useState(0)
  const [feedback, setFeedback] = useState("Please don't click this button.")
  const [mood, setMood] = useState('normal')
  const [ending, setEnding] = useState(null)
  const [glitch, setGlitch] = useState(false)
  const [flash, setFlash] = useState(false)
  const [achievement, setAchievement] = useState(null)
  const [found, setFound] = useState(() => getEvents('dontclick').length)
  const lastClick = useRef(0)
  const rapidStreak = useRef(0)
  const idleTimer = useRef(null)

  function stageOf(n) {
    if (n <= 3) return 0
    if (n <= 10) return 1
    if (n <= 20) return 2
    return 3
  }

  function moodOf(n) {
    if (n <= 0) return 'normal'
    if (n <= 5) return 'confused'
    if (n <= 15) return 'angry'
    if (n <= 50) return 'broken'
    return 'done'
  }

  function say(text) {
    setFeedback(text)
    setFlash(true)
    setTimeout(() => setFlash(false), 180)
  }

  function fireEvent(ev) {
    if (recordEvent('dontclick', ev.id)) {
      setFound(getEvents('dontclick').length)
    }
    say(ev.text)
  }

  function click() {
    if (ending) return
    const now = Date.now()
    const n = count + 1
    setCount(n)
    setMood(moodOf(n))

    // 间隔点击（>6 秒没点，再次点击）
    if (lastClick.current > 0 && now - lastClick.current > 6000) {
      fireEvent(SPECIAL.interval)
      lastClick.current = now
      return
    }

    // 连续快速点击检测
    if (now - lastClick.current < 350) {
      rapidStreak.current += 1
      if (rapidStreak.current >= 3) {
        setGlitch(true)
        const ev = SPECIAL.rapid[Math.floor(Math.random() * SPECIAL.rapid.length)]
        fireEvent(ev)
        setTimeout(() => setGlitch(false), 500)
        rapidStreak.current = 0
        lastClick.current = now
        return
      }
    } else {
      rapidStreak.current = 0
    }
    lastClick.current = now

    // 事件选择：里程碑 / 彩蛋 / 稀有 / 随机
    let ev
    if (MILESTONES[n]) {
      ev = MILESTONES[n]
    } else if (EASTER_EGGS[n]) {
      ev = EASTER_EGGS[n]
    } else {
      const r = Math.random()
      const stage = stageOf(n)
      if (r < 0.04) {
        // 稀有事件
        ev = EVENTS.filter((e) => e.type === 'rare')[Math.floor(Math.random() * 5)]
      } else if (r < 0.12 || stage >= 2) {
        // 异常事件（后期更多）
        const glitchPool = EVENTS.filter((e) => e.type === 'glitch')
        if (glitchPool.length && Math.random() < 0.4) {
          ev = glitchPool[Math.floor(Math.random() * glitchPool.length)]
        } else {
          const pool = EVENTS.filter((e) => e.type !== 'rare' && e.type !== 'glitch')
          ev = pool[Math.floor(Math.random() * pool.length)]
        }
      } else {
        // 普通/搞笑
        const pool = EVENTS.filter((e) => e.type === 'normal' || e.type === 'funny')
        ev = pool[Math.floor(Math.random() * pool.length)]
      }
    }
    fireEvent(ev)

    // 成就
    if (n === 1 && unlockAchievement('dontclick', 'first')) setAchievement('FIRST CLICK — 第一次点击。')
    if (n === 10 && unlockAchievement('dontclick', 'rebel')) setAchievement('REBEL — 点击 10 次。')
    if (n === 50 && unlockAchievement('dontclick', 'chaos')) setAchievement('CHAOS AGENT — 点击 50 次。')
    if (found >= 20 && unlockAchievement('dontclick', 'archivist')) setAchievement('ARCHIVIST — 发现 20 个事件。')

    // 隐藏结局：100 次触发系统故障
    if (n >= 100) {
      triggerFailure()
      return
    }

    clearTimeout(idleTimer.current)
    idleTimer.current = setTimeout(() => {
      if (!ending) {
        if (recordEvent('dontclick', SPECIAL.idle.id)) setFound(getEvents('dontclick').length)
        setFeedback(SPECIAL.idle.text)
      }
    }, 10000)
  }

  function triggerFailure() {
    setGlitch(true)
    setMood('broken')
    setTimeout(() => {
      setGlitch(false)
      setEnding('failure')
      recordPlay('dontclick', count + 1)
      unlockAchievement('dontclick', 'destroyer')
    }, 1200)
  }

  function endGame() {
    clearTimeout(idleTimer.current)
    if (count === 0) {
      setEnding('obedient')
      recordPlay('dontclick', 0)
      unlockAchievement('dontclick', 'obedient')
    } else {
      setEnding('rebel')
      recordPlay('dontclick', count)
    }
  }

  function restart() {
    setCount(0)
    setFeedback("Please don't click this button.")
    setMood('normal')
    setEnding(null)
    setGlitch(false)
    setAchievement(null)
    rapidStreak.current = 0
    clearTimeout(idleTimer.current)
  }

  useEffect(() => () => clearTimeout(idleTimer.current), [])

  if (ending) {
    const e = ENDINGS[ending]
    const foundList = getEvents('dontclick')
    return (
      <GameShell game={game} onBack={onBack} rules={COPY.games.dontclick.rules}>
        <div className={`dnc-ending ${ending === 'failure' ? 'glitch' : ''}`}>
          <Ghost mood={ending === 'obedient' ? 'normal' : ending === 'rebel' ? 'confused' : 'broken'} />
          <div className="dnc-ending-title" style={{ color: e.color }}>
            {e.title}
          </div>
          <div className="dnc-ending-text">{e.text}</div>
          <div className="dnc-ending-score">TOTAL CLICKS: {count}</div>
          <div className="dnc-codex">
            EVENT CODEX: {foundList.length} / {TOTAL_EVENTS}
          </div>
          <div className="game-actions">
            <button className="btn primary" onClick={restart}>
              ▸ 重新开始
            </button>
            <button className="btn ghost" onClick={onBack}>
              ← 返回大厅
            </button>
          </div>
        </div>
      </GameShell>
    )
  }

  return (
    <GameShell game={game} onBack={onBack} rules={COPY.games.dontclick.rules}>
      <div className={`game-stage dnc ${glitch ? 'glitching' : ''}`}>
        <div className="dnc-window-title">
          <span>WARNING.exe</span>
          <span className="dnc-unstable">SYSTEM STATUS: UNSTABLE</span>
        </div>
        <div className="dnc-subtitle">PLEASE DON’T. SERIOUSLY.</div>

        <Ghost mood={mood} />

        <button className={`dontclick-btn ${flash ? 'flash' : ''}`} onClick={click}>
          DO NOT CLICK
        </button>

        <div className="game-count">CLICK COUNT: {String(count).padStart(3, '0')}</div>

        <div className="game-taunt">{feedback}</div>

        <div className="dnc-codex">
          EVENT CODEX: {found} / {TOTAL_EVENTS}
        </div>

        {achievement && <div className="game-achievement">★ {achievement}</div>}

        <div className="game-actions">
          <button className="btn ghost" onClick={endGame}>
            ▸ 结束游戏
          </button>
          <button className="btn ghost" onClick={restart}>
            ▸ 重新开始
          </button>
        </div>
      </div>
    </GameShell>
  )
}
