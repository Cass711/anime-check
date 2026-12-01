import { useEffect, useRef, useState } from 'react'

const QUOTES = [
  '人类真难理解。',
  '你确定要继续吗？',
  '我好像发现了什么。',
  'ERROR: TOO MANY FEELINGS.',
  '系统正在观察你。',
  '别担心，我也看不懂你。',
  '这个数据库快满了。',
  '你看起来不太正常。',
  '戳我也不会告诉你答案。',
  '我只是一段像素。',
  '正在思考人生的意义……没有。',
]

// 表情：眼睛行（12 字符）+ 颜色 + 状态名
const STATES = {
  idle: { color: '#a78bfa', name: 'IDLE', eyes: '111122111221' },
  happy: { color: '#ff8fab', name: 'HAPPY', eyes: '112111121112' },
  think: { color: '#7de2d1', name: 'THINKING', eyes: '112211221122' },
  sleep: { color: '#5a5a7a', name: 'Zzz…', eyes: '111133333311' },
  error: { color: '#ff6b81', name: 'ERROR', eyes: '116611116611' },
  wink: { color: '#fbbf24', name: 'WINK', eyes: '111122111331' },
  excited: { color: '#60a5fa', name: '!!', eyes: '114411114411' },
  glitch: { color: '#c084fc', name: 'GLITCH', eyes: '115511115511' },
}

function makeGhost(eyes) {
  return [
    '...111111...',
    '..11111111..',
    '.1111111111.',
    '111111111111',
    eyes,
    '111111111111',
    '111111111111',
    '111111111111',
    '111111111111',
    '1.11.11.11.1',
    '.1..1..1..1.',
  ]
}

const POS_KEY = 'mascot_pos'

function loadPos() {
  try {
    return JSON.parse(localStorage.getItem(POS_KEY) || 'null')
  } catch {
    return null
  }
}

export default function Mascot() {
  const [quote, setQuote] = useState(null)
  const [state, setState] = useState('idle')
  const [bounce, setBounce] = useState(false)
  const [pos, setPos] = useState(loadPos)
  const drag = useRef(null)

  useEffect(() => {
    const cycle = () => {
      const r = Math.random()
      const states = Object.keys(STATES)
      if (r < 0.5) {
        const s = states[Math.floor(Math.random() * states.length)]
        setState(s)
        if (s === 'think' || s === 'error' || s === 'excited' || s === 'glitch') {
          setQuote(QUOTES[Math.floor(Math.random() * QUOTES.length)])
        }
        setTimeout(() => {
          setQuote(null)
          setState('idle')
        }, 3000)
      } else if (r < 0.65) {
        setState('sleep')
        setTimeout(() => setState('idle'), 2600)
      } else if (r < 0.75) {
        setState('happy')
        setTimeout(() => setState('idle'), 2000)
      } else if (r < 0.85) {
        setState('wink')
        setTimeout(() => setState('idle'), 1500)
      }
    }
    const first = setTimeout(cycle, 6000)
    const interval = setInterval(cycle, 16000)
    return () => {
      clearTimeout(first)
      clearInterval(interval)
    }
  }, [])

  function poke() {
    setBounce(true)
    setTimeout(() => setBounce(false), 450)
    const states = ['happy', 'think', 'error', 'excited', 'wink', 'glitch']
    const s = states[Math.floor(Math.random() * states.length)]
    setState(s)
    setQuote(QUOTES[Math.floor(Math.random() * QUOTES.length)])
    setTimeout(() => {
      setQuote(null)
      setState('idle')
    }, 2600)
  }

  // 长按拖拽调整位置
  function onPointerDown(e) {
    const startX = e.clientX
    const startY = e.clientY
    const startPos = pos || { x: null, y: null }
    drag.current = {
      longTimer: setTimeout(() => {
        drag.current.dragging = true
        drag.current.startX = startX
        drag.current.startY = startY
        drag.current.base = startPos
      }, 300),
      moved: false,
    }
  }

  function onPointerMove(e) {
    if (!drag.current) return
    if (drag.current.dragging) {
      drag.current.moved = true
      const baseX = drag.current.base.x ?? (window.innerWidth - 80)
      const baseY = drag.current.base.y ?? (window.innerHeight - 160)
      const x = Math.max(0, Math.min(window.innerWidth - 70, baseX + (e.clientX - drag.current.startX)))
      const y = Math.max(0, Math.min(window.innerHeight - 70, baseY + (e.clientY - drag.current.startY)))
      setPos({ x, y })
    }
  }

  function onPointerUp() {
    if (!drag.current) return
    clearTimeout(drag.current.longTimer)
    const wasDragging = drag.current.dragging && drag.current.moved
    drag.current = null
    if (!wasDragging) {
      poke()
    } else {
      localStorage.setItem(POS_KEY, JSON.stringify(pos))
    }
  }

  const st = STATES[state]
  const ghost = makeGhost(st.eyes)
  const color = st.color

  const style = pos
    ? { left: pos.x, top: pos.y, right: 'auto', bottom: 'auto' }
    : undefined

  return (
    <div
      className={`mascot ${state} ${bounce ? 'bounce' : ''}`}
      style={style}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
      title="戳一下互动，长按拖动位置"
      aria-label="像素幽灵吉祥物，点击互动，长按拖动"
    >
      {quote && <div className="mascot-bubble">{quote}</div>}
      <svg
        className="mascot-ghost"
        width="52"
        height="48"
        viewBox="0 0 12 11"
        shapeRendering="crispEdges"
      >
        {ghost.map((row, y) =>
          row.split('').map((cell, x) => {
            if (cell === '.') return null
            if (cell === '1') return <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={color} />
            // 眼睛等细节用深色
            return <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#17172b" />
          }),
        )}
      </svg>
      <div className="mascot-state">{st.name}</div>
    </div>
  )
}
