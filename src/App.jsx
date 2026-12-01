import { useEffect, useState } from 'react'
import Wave from './components/Wave.jsx'
import Quiz from './components/Quiz.jsx'
import FishingZone from './components/FishingZone.jsx'
import Admin from './components/Admin.jsx'
import Mascot from './components/Mascot.jsx'

const TABS = [
  { id: 'wave', label: '▸ 电波' },
  { id: 'fish', label: '🐟 摸鱼' },
  { id: 'quiz', label: '▸ 测试' },
]

const BOOT_LINES = [
  'BIOS INITIALIZING…',
  'LOADING HUMAN DATABASE…',
  'ANALYZING UNKNOWN ENTITY…',
  'WELCOME, HUMAN.',
]

const THEMES = [
  { id: 'default', label: 'VIOLET' },
  { id: 'cyber', label: 'CYBER' },
  { id: 'pink', label: 'PINK' },
  { id: 'amber', label: 'AMBER' },
]

export default function App() {
  const [tab, setTab] = useState('wave')
  const [showAdmin, setShowAdmin] = useState(false)
  const [booting, setBooting] = useState(true)
  const [bootLines, setBootLines] = useState([])
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'default')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme === 'default' ? '' : theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  function cycleTheme() {
    const i = THEMES.findIndex((t) => t.id === theme)
    setTheme(THEMES[(i + 1) % THEMES.length].id)
  }

  useEffect(() => {
    const timers = []
    BOOT_LINES.forEach((line, i) => {
      timers.push(setTimeout(() => setBootLines((prev) => [...prev, line]), 300 + i * 420))
    })
    timers.push(setTimeout(() => setBooting(false), 300 + BOOT_LINES.length * 420 + 250))
    return () => timers.forEach(clearTimeout)
  }, [])

  function go(t) {
    setTab(t)
    setShowAdmin(false)
  }

  if (booting) {
    return (
      <div className="startup" onClick={() => setBooting(false)}>
        <div className="startup-lines">
          {bootLines.map((l, i) => (
            <div key={i} className="startup-line">
              <span className="startup-cursor">▮</span> {l}
            </div>
          ))}
        </div>
        <div className="startup-hint">[ CLICK TO SKIP ]</div>
      </div>
    )
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <span className="brand-emoji">▦</span>
          <div className="brand-text">
            <h1>404 HUMAN NOT FOUND</h1>
            <span className="brand-sub">HUMAN ANOMALY RESEARCH CENTER · A DATABASE OF HUMAN ANOMALIES.</span>
          </div>
        </div>
        <nav className="tabs">
          {TABS.map((t) => (
            <button
              key={t.id}
              className={`tab ${tab === t.id && !showAdmin ? 'active' : ''}`}
              onClick={() => go(t.id)}
            >
              {t.label}
            </button>
          ))}
        </nav>
      </header>

      <div className="system-bar">
        <span>
          SYSTEM STATUS: <em className="unstable">UNSTABLE</em>
        </span>
        <span>VERSION 1.0.0</span>
        <span>{showAdmin ? 'MODE: ADMIN' : 'NETWORK: CONNECTED'}</span>
        <button className="theme-btn" onClick={cycleTheme} title="点击切换主题">
          THEME: {THEMES.find((t) => t.id === theme)?.label}
        </button>
      </div>

      <main className="main">
        {showAdmin ? (
          <Admin onBack={() => setShowAdmin(false)} />
        ) : tab === 'wave' ? (
          <Wave />
        ) : tab === 'fish' ? (
          <FishingZone />
        ) : (
          <Quiz />
        )}
      </main>

      <footer className="footer">
        <span>404 HUMAN NOT FOUND · HUMAN ANOMALY RESEARCH CENTER</span>
        <button className="admin-link" onClick={() => setShowAdmin(true)}>
          ▸ ADMIN
        </button>
      </footer>

      <Mascot />
    </div>
  )
}
