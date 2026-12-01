import { useState } from 'react'

// 游戏规则可展开面板：放在游戏开始前，不遮挡操作
export default function HowToPlay({ rules, title = 'HOW TO PLAY' }) {
  const [open, setOpen] = useState(false)
  if (!rules || rules.length === 0) return null
  return (
    <div className="htp">
      <button className="htp-toggle" onClick={() => setOpen(!open)}>
        <span className="htp-arrow">{open ? '▾' : '▸'}</span> {title}
      </button>
      {open && (
        <ol className="htp-list">
          {rules.map((r, i) => (
            <li key={i}>{r}</li>
          ))}
        </ol>
      )}
    </div>
  )
}
