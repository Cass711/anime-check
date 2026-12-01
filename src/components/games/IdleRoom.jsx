import { useEffect, useRef, useState } from 'react'
import { GAMES, recordPlay, unlockAchievement, recordEvent, getEvents } from '../../games.js'
import GameShell from './GameShell.jsx'
import { COPY } from '../../copy.js'

const game = GAMES.find((g) => g.id === 'nothingtodo')

const WEATHERS = ['night', 'rain', 'snow', 'dusk', 'clear']
const WEATHER_LABEL = { night: 'NIGHT', rain: 'RAIN', snow: 'SNOW', dusk: 'DUSK', clear: 'CLEAR' }

const COMPUTER_MSGS = [
  '> 没有新消息。',
  '> 上次关机：3 天前。',
  '> 系统建议：保持现状。',
  '> 电量充足，无事可做。',
  '> 检测到你在摸鱼。批准。',
  '> 今日待办：无。',
  '> 一只猫正在使用你的键盘。',
  '> 屏幕保护程序已运行 214 小时。',
]

const PLANT_MSGS = ['它看起来心情不错。', '它在缓慢地光合作用。', '它不需要你做什么。', '它和你一样，安静地待着。']

const CAT_MSGS = { sleeping: '小猫正在睡觉。', awake: '小猫醒了，看了你一眼。', rolling: '小猫翻了个身，继续睡。' }

const SHELF_MSGS = [
  '你抽出一本书：《如何什么都不做》。',
  '这本书的书签停在第 0 页。',
  '书架深处有一本《摸鱼完全指南》。',
  '一本很旧的书，翻开全是空白。',
  '《发呆的艺术》第 3 版，还是新的。',
]

const DRINK_MSGS = [
  '饮料还是温的。',
  '你喝了一口。味道像时间。',
  '杯底有一只像素小熊。',
  '这已经是第 N 杯了，但无所谓。',
]

const RADIO_MSGS = [
  '电台正在播放白噪音。',
  '「欢迎收听无事可做电台。」',
  '电台传来一段断断续续的旋律。',
  '「现在时间：不重要。」',
  '电台只有电流声。很好。',
  '「下面这首曲子，送给正在发呆的你。」',
]

// 可收集的小物件（点击物品低概率发现）
const COLLECTIBLES = [
  { id: 'stone', name: '像素石子', icon: '·' },
  { id: 'ticket', name: '旧车票', icon: '▭' },
  { id: 'flower', name: '干花', icon: '✿' },
  { id: 'marble', name: '玻璃弹珠', icon: '●' },
  { id: 'photo', name: '褪色的照片', icon: '▣' },
  { id: 'coin', name: '未知硬币', icon: '◈' },
  { id: 'key', name: '生锈的钥匙', icon: '⚿' },
  { id: 'note', name: '一张纸条', icon: '✉' },
]

const EVENTS = [
  { text: '小猫突然打了个哈欠。', icon: '◈' },
  { text: '窗外有一颗流星划过。', icon: '✦' },
  { text: '电脑屏幕自动亮了起来。', icon: '▣' },
  { text: '桌上的饮料冒出热气。', icon: '☕' },
  { text: '窗外出现了一只奇怪的像素生物。', icon: '◈' },
  { text: '屏幕弹出一条来自未知用户的消息。', icon: '✉' },
]

const ACHIEVEMENTS = [
  { sec: 60, key: 'one_min', text: '1 MINUTE — 初次发呆。' },
  { sec: 600, key: 'ten_min', text: '10 MINUTES — 专业摸鱼选手。' },
  { sec: 1800, key: 'thirty_min', text: '30 MINUTES — 时间管理大师（反面教材）。' },
  { sec: 3600, key: 'sixty_min', text: '60 MINUTES — 已与现实世界失去联系。' },
]

function fmt(sec) {
  const m = Math.floor(sec / 60)
  const s = sec % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export default function IdleRoom({ onBack }) {
  const [weather, setWeather] = useState('night')
  const [lightOn, setLightOn] = useState(true)
  const [windowOpen, setWindowOpen] = useState(false)
  const [catState, setCatState] = useState('sleeping')
  const [lyingDown, setLyingDown] = useState(false)
  const [computerMsg, setComputerMsg] = useState(null)
  const [plantMsg, setPlantMsg] = useState(null)
  const [catMsg, setCatMsg] = useState(null)
  const [event, setEvent] = useState(null)
  const [soundOn, setSoundOn] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [achievement, setAchievement] = useState(null)
  const [shelfMsg, setShelfMsg] = useState(null)
  const [drinkMsg, setDrinkMsg] = useState(null)
  const [radioOn, setRadioOn] = useState(false)
  const [radioMsg, setRadioMsg] = useState(null)
  const [collected, setCollected] = useState(() =>
    getEvents('nothingtodo').filter((e) => e.startsWith('col_')).length,
  )
  const audioRef = useRef(null)
  const unlockedRef = useRef(new Set())

  // 天气随机变化（45 秒左右）
  useEffect(() => {
    const t = setInterval(() => setWeather(WEATHERS[Math.floor(Math.random() * WEATHERS.length)]), 45000)
    return () => clearInterval(t)
  }, [])

  // 计时 + 成就 + 离开时记录
  useEffect(() => {
    const start = Date.now()
    const t = setInterval(() => {
      const sec = Math.floor((Date.now() - start) / 1000)
      setElapsed(sec)
      for (const a of ACHIEVEMENTS) {
        if (sec >= a.sec && !unlockedRef.current.has(a.key)) {
          unlockedRef.current.add(a.key)
          if (unlockAchievement('nothingtodo', a.key)) setAchievement(a.text)
        }
      }
    }, 1000)
    return () => {
      clearInterval(t)
      const sec = Math.floor((Date.now() - start) / 1000)
      if (sec > 0) recordPlay('nothingtodo', sec)
    }
  }, [])

  // 随机事件（低频：20~50 秒一次）
  useEffect(() => {
    let t
    const schedule = () => {
      t = setTimeout(() => {
        setEvent(EVENTS[Math.floor(Math.random() * EVENTS.length)])
        setTimeout(() => setEvent(null), 4000)
        schedule()
      }, 20000 + Math.random() * 30000)
    }
    schedule()
    return () => clearTimeout(t)
  }, [])

  // 音效（Web Audio 白噪音，模拟雨声/环境音）
  function toggleSound() {
    if (audioRef.current) {
      try {
        audioRef.current.noise.stop()
        audioRef.current.ctx.close()
      } catch {
        /* ignore */
      }
      audioRef.current = null
      setSoundOn(false)
      return
    }
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext
      const ctx = new Ctx()
      const size = 2 * ctx.sampleRate
      const buffer = ctx.createBuffer(1, size, ctx.sampleRate)
      const data = buffer.getChannelData(0)
      for (let i = 0; i < size; i++) data[i] = Math.random() * 2 - 1
      const noise = ctx.createBufferSource()
      noise.buffer = buffer
      noise.loop = true
      const filter = ctx.createBiquadFilter()
      filter.type = 'lowpass'
      filter.frequency.value = 700
      const gain = ctx.createGain()
      gain.gain.value = 0.1
      noise.connect(filter)
      filter.connect(gain)
      gain.connect(ctx.destination)
      noise.start()
      audioRef.current = { ctx, noise }
      setSoundOn(true)
    } catch {
      /* ignore */
    }
  }

  function clickWindow() {
    setWindowOpen((v) => !v)
  }
  function clickLamp() {
    setLightOn((v) => !v)
  }
  function clickComputer() {
    setComputerMsg(COMPUTER_MSGS[Math.floor(Math.random() * COMPUTER_MSGS.length)])
  }
  function clickCat() {
    const next = catState === 'sleeping' ? 'awake' : catState === 'awake' ? 'rolling' : 'sleeping'
    setCatState(next)
    setCatMsg(CAT_MSGS[next])
  }
  function clickPlant() {
    setPlantMsg(PLANT_MSGS[Math.floor(Math.random() * PLANT_MSGS.length)])
  }
  function clickBed() {
    setLyingDown((v) => !v)
  }
  function clickShelf() {
    setShelfMsg(SHELF_MSGS[Math.floor(Math.random() * SHELF_MSGS.length)])
    maybeCollect()
  }
  function clickDrink() {
    setDrinkMsg(DRINK_MSGS[Math.floor(Math.random() * DRINK_MSGS.length)])
    maybeCollect()
  }
  function clickRadio() {
    setRadioOn((v) => !v)
    setRadioMsg(radioOn ? null : RADIO_MSGS[Math.floor(Math.random() * RADIO_MSGS.length)])
  }
  function maybeCollect() {
    if (Math.random() >= 0.12) return
    const found = getEvents('nothingtodo')
      .filter((e) => e.startsWith('col_'))
      .map((e) => e.slice(4))
    const available = COLLECTIBLES.filter((c) => !found.includes(c.id))
    if (available.length === 0) return
    const c = available[Math.floor(Math.random() * available.length)]
    if (recordEvent('nothingtodo', 'col_' + c.id)) {
      setCollected(getEvents('nothingtodo').filter((e) => e.startsWith('col_')).length)
      setEvent({ text: `你发现了一个小物件：${c.icon} ${c.name}。`, icon: c.icon })
    }
  }

  return (
    <GameShell game={game} onBack={onBack} rules={COPY.games.nothingtodo.rules}>
      <div
        className={`idle-room weather-${weather} ${lightOn ? 'light-on' : 'light-off'} ${windowOpen ? 'window-open' : ''} ${lyingDown ? 'lying-down' : ''}`}
      >
        <div className="ir-topbar">
          <span className="ir-weather">WEATHER: {WEATHER_LABEL[weather]}</span>
          <span className="ir-timer">TIME SPENT DOING NOTHING: {fmt(elapsed)}</span>
          <button className="ir-sound" onClick={toggleSound}>
            {soundOn ? '♪ SOUND: ON' : '♪ SOUND: OFF'}
          </button>
        </div>

        <div className="ir-room">
          <button className="ir-window" onClick={clickWindow} title="窗户">
            <span className="ir-sky">
              {weather === 'rain' && <span className="ir-rain"><i /><i /><i /><i /></span>}
              {weather === 'snow' && <span className="ir-snow"><i /><i /><i /><i /></span>}
              {weather === 'clear' && <span className="ir-stars"><i /><i /><i /><i /></span>}
              {weather === 'dusk' && <span className="ir-dusk" />}
              {weather === 'night' && <span className="ir-moon" />}
            </span>
            <span className="ir-window-frame">▨</span>
          </button>

          <button className="ir-bed" onClick={clickBed} title="床">
            <span className="ir-bed-icon">▭</span>
            {lyingDown && <span className="ir-lying">Zzz…</span>}
          </button>

          <button className="ir-computer" onClick={clickComputer} title="电脑">
            <span className="ir-computer-icon">▣</span>
          </button>

          <button className="ir-lamp" onClick={clickLamp} title="台灯">
            <span className="ir-lamp-icon">{lightOn ? '◐' : '◑'}</span>
          </button>

          <button className="ir-plant" onClick={clickPlant} title="植物">
            <span className="ir-plant-icon">⚘</span>
          </button>

          <button className={`ir-cat cat-${catState}`} onClick={clickCat} title="小猫">
            <span className="ir-cat-icon">🐱</span>
          </button>

          <button className="ir-shelf" onClick={clickShelf} title="书架">
            <span className="ir-shelf-icon">▤</span>
          </button>

          <button className="ir-drink" onClick={clickDrink} title="饮料">
            <span className="ir-drink-icon">☕</span>
          </button>

          <button className={`ir-radio ${radioOn ? 'on' : ''}`} onClick={clickRadio} title="收音机">
            <span className="ir-radio-icon">♪</span>
          </button>
        </div>

        <div className="ir-feedback">
          {event && <div className="ir-event">◈ {event.text}</div>}
          {computerMsg && <div className="ir-popup">{computerMsg}</div>}
          {plantMsg && <div className="ir-popup">⚘ {plantMsg}</div>}
          {catMsg && <div className="ir-popup">🐱 {catMsg}</div>}
          {shelfMsg && <div className="ir-popup">▤ {shelfMsg}</div>}
          {drinkMsg && <div className="ir-popup">☕ {drinkMsg}</div>}
          {radioMsg && <div className="ir-popup">♪ {radioMsg}</div>}
          {achievement && <div className="ir-achievement">★ {achievement}</div>}
        </div>
        <div className="ir-collection">收藏的小物件：{collected} / {COLLECTIBLES.length}</div>
      </div>
    </GameShell>
  )
}
