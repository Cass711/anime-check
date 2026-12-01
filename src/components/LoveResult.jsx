import { useMemo, useState } from 'react'
import { computeLoveReport, getEnding, indicatorComment, pick, LOVE_INDICATORS } from '../loveData.js'

export default function LoveResult({ quiz, answers, stats, onRestart, onBack }) {
  const report = useMemo(() => computeLoveReport(quiz, answers), [quiz, answers])
  const { mainKey, subKey, scores, indicators, ending } = report
  const main = quiz.results[mainKey]
  const sub = subKey ? quiz.results[subKey] : null
  const end = getEnding(ending)
  const [charId] = useState(() => `LV-${Math.floor(100000 + Math.random() * 900000)}`)
  const [egg] = useState(() => pick(quiz.endingEggs))
  const [posterUrl, setPosterUrl] = useState(null)

  function generatePoster() {
    const url = drawPoster({ main, sub, scores, indicators, ending: end, charId })
    setPosterUrl(url)
  }
  function downloadPoster() {
    const a = document.createElement('a')
    a.href = posterUrl
    a.download = `LOVE_SIMULATION_${main.code.replace(/\//g, '')}.png`
    a.click()
  }

  return (
    <div className="love-report">
      <div className="love-card" style={{ '--accent': main.color }}>
        <div className="love-statusbar">
          <span>LOVE SIMULATION COMPLETE</span>
          <span className="love-blink">■</span>
        </div>
        <h2 className="love-complete">「角色分配完成。」</h2>
        <div className="love-id">CHARACTER ID：{charId}</div>

        <div className="love-main">
          <div className="love-main-type" style={{ color: main.color }}>
            {main.code}
          </div>
          <div className="love-main-name">{main.name}</div>
          <div className="love-title">{main.title}</div>
          {sub && (
            <div className="love-sub">
              SUB TYPE：{sub.code} {sub.name}
            </div>
          )}
        </div>

        <div className="love-section">
          <div className="love-section-title">▸ 角色定位</div>
          <p className="love-desc">{main.desc}</p>
        </div>

        <div className="love-section">
          <div className="love-section-title">▸ 恋爱模式</div>
          <ul className="love-list">
            {main.loveMode.map((m, i) => (
              <li key={i}>{m}</li>
            ))}
          </ul>
        </div>

        <div className="love-section">
          <div className="love-section-title">▸ 情绪表达方式</div>
          <p className="love-desc">{indicatorComment('tsundereLevel', indicators.tsundereLevel)}</p>
        </div>

        <div className="love-section">
          <div className="love-section-title">▸ 经典剧情</div>
          <p className="love-desc">{main.scenes}</p>
        </div>

        <div className="love-section">
          <div className="love-section-title">▸ 代表动漫角色</div>
          <div className="love-chars">
            {main.characters.map((c) => (
              <span key={c.name} className="love-char-tag">
                {c.name} {c.work}
              </span>
            ))}
          </div>
        </div>

        {main.note && <p className="love-note">{main.note}</p>}

        <div className="love-section">
          <div className="love-section-title">▸ 专属台词</div>
          <div className="love-line" style={{ color: main.color }}>
            {main.line}
          </div>
        </div>

        <div className="love-section">
          <div className="love-section-title">▸ 八维属性分布</div>
          <RadarChart scores={scores} results={quiz.results} color={main.color} />
        </div>

        <div className="love-section">
          <div className="love-section-title">▸ 隐藏指标</div>
          <div className="love-indicators">
            {LOVE_INDICATORS.map((ind) => {
              const v = indicators[ind.key]
              return (
                <div className="love-ind" key={ind.key}>
                  <div className="love-ind-head">
                    <span className="love-ind-label">
                      {ind.label} <i>{ind.zh}</i>
                    </span>
                    <span className="love-ind-val" style={{ color: main.color }}>
                      {v}%
                    </span>
                  </div>
                  <div className="love-ind-track">
                    <div className="love-ind-fill" style={{ width: `${v}%`, background: main.color }} />
                  </div>
                  <div className="love-ind-comment">{indicatorComment(ind.key, v)}</div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="love-section love-ending">
          <div className="love-section-title">▸ 特殊结局</div>
          <div className="love-ending-code" style={{ color: main.color }}>
            {end.code} · {end.name}
          </div>
          <div className="love-ending-zh">「{end.zh}」</div>
          <p className="love-ending-text">{end.text}</p>
        </div>

        <div className="love-egg">「{egg}」</div>

        <div className="love-actions">
          <button className="love-btn primary" onClick={generatePoster}>
            [ DOWNLOAD CHARACTER CARD ]
          </button>
          <button className="love-btn" onClick={onRestart}>
            [ RESTART SIMULATION ]
          </button>
          <button className="love-btn" onClick={onBack}>
            [ 返回列表 ]
          </button>
        </div>
      </div>

      {posterUrl && (
        <div className="poster-modal" onClick={() => setPosterUrl(null)}>
          <div className="poster-box" onClick={(e) => e.stopPropagation()}>
            <img src={posterUrl} alt="角色档案卡" />
            <div className="poster-actions">
              <button className="btn primary" onClick={downloadPoster}>
                下载保存
              </button>
              <button className="btn ghost" onClick={() => setPosterUrl(null)}>
                关闭
              </button>
            </div>
            <p className="hint">长按图片或点下载，发朋友圈 / 小红书 / 微博</p>
          </div>
        </div>
      )}
    </div>
  )
}

// —— SVG 八维雷达图 ——
function RadarChart({ scores, results, color }) {
  const keys = Object.keys(scores)
  const n = keys.length
  const cx = 120
  const cy = 110
  const r = 78
  const maxScore = Math.max(...Object.values(scores), 1)

  const pt = (i, ratio) => {
    const angle = (Math.PI * 2 * i) / n - Math.PI / 2
    return [cx + Math.cos(angle) * r * ratio, cy + Math.sin(angle) * r * ratio]
  }

  const gridPoly = (ratio) => keys.map((_, i) => pt(i, ratio).join(',')).join(' ')
  const dataPoly = keys.map((k, i) => pt(i, scores[k] / maxScore).join(',')).join(' ')

  return (
    <svg viewBox="0 0 240 220" className="love-radar">
      {[0.25, 0.5, 0.75, 1].map((ratio) => (
        <polygon key={ratio} points={gridPoly(ratio)} fill="none" stroke="rgba(255,255,255,0.12)" />
      ))}
      {keys.map((_, i) => {
        const [x, y] = pt(i, 1)
        return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="rgba(255,255,255,0.12)" />
      })}
      <polygon points={dataPoly} fill={color + '44'} stroke={color} strokeWidth="2" />
      {keys.map((k, i) => {
        const [x, y] = pt(i, 1.18)
        return (
          <text key={k} x={x} y={y} textAnchor="middle" className="love-radar-label">
            {results[k].name.slice(0, 2)}
          </text>
        )
      })}
    </svg>
  )
}

// —— 赛博恋爱游戏风分享卡（canvas 1080×1350） ——
function drawPoster({ main, sub, scores, indicators, ending, charId }) {
  const W = 1080
  const H = 1350
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')
  ctx.imageSmoothingEnabled = false
  const mono = '"Courier New", Consolas, monospace'

  // 背景
  const grad = ctx.createLinearGradient(0, 0, 0, H)
  grad.addColorStop(0, '#0a0a14')
  grad.addColorStop(1, '#1a0b1e')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, W, H)

  // 网格
  ctx.strokeStyle = 'rgba(255,255,255,0.04)'
  ctx.lineWidth = 1
  for (let x = 0; x < W; x += 45) {
    ctx.beginPath()
    ctx.moveTo(x, 0)
    ctx.lineTo(x, H)
    ctx.stroke()
  }
  for (let y = 0; y < H; y += 45) {
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(W, y)
    ctx.stroke()
  }

  // 顶部
  let y = 90
  ctx.textAlign = 'center'
  ctx.fillStyle = main.color
  ctx.font = `bold 40px ${mono}`
  ctx.fillText('LOVE SIMULATION', W / 2, y)
  y += 48
  ctx.fillStyle = 'rgba(255,255,255,0.7)'
  ctx.font = `24px ${mono}`
  ctx.fillText('恋爱番宇宙 · 角色分配中心', W / 2, y)

  y += 60
  ctx.strokeStyle = main.color
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.moveTo(70, y)
  ctx.lineTo(W - 70, y)
  ctx.stroke()

  // 角色
  y += 90
  ctx.fillStyle = main.color
  ctx.font = `bold 84px ${mono}`
  ctx.fillText(main.code, W / 2, y)
  y += 56
  ctx.fillStyle = '#fff'
  ctx.font = `bold 56px "PingFang SC","Microsoft YaHei",sans-serif`
  ctx.fillText(main.name, W / 2, y)
  y += 50
  ctx.fillStyle = 'rgba(255,255,255,0.75)'
  ctx.font = `26px "PingFang SC","Microsoft YaHei",sans-serif`
  ctx.fillText(main.title, W / 2, y)

  if (sub) {
    y += 56
    ctx.fillStyle = 'rgba(255,255,255,0.6)'
    ctx.font = `26px ${mono}`
    ctx.fillText(`SUB TYPE: ${sub.code} ${sub.name}`, W / 2, y)
  }

  y += 44
  ctx.fillStyle = 'rgba(255,255,255,0.5)'
  ctx.font = `22px ${mono}`
  ctx.fillText(`CHARACTER ID: ${charId}`, W / 2, y)

  // 雷达图（简版）
  y += 40
  const cx = W / 2
  const cy = y + 130
  const r = 120
  const keys = Object.keys(scores)
  const maxScore = Math.max(...Object.values(scores), 1)
  const pt = (i, ratio) => {
    const a = (Math.PI * 2 * i) / keys.length - Math.PI / 2
    return [cx + Math.cos(a) * r * ratio, cy + Math.sin(a) * r * ratio]
  }
  ctx.strokeStyle = 'rgba(255,255,255,0.15)'
  for (let g = 1; g <= 4; g++) {
    ctx.beginPath()
    keys.forEach((_, i) => {
      const [x, yy] = pt(i, g / 4)
      i === 0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy)
    })
    ctx.closePath()
    ctx.stroke()
  }
  ctx.beginPath()
  keys.forEach((k, i) => {
    const [x, yy] = pt(i, scores[k] / maxScore)
    i === 0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy)
  })
  ctx.closePath()
  ctx.fillStyle = main.color + '55'
  ctx.fill()
  ctx.strokeStyle = main.color
  ctx.lineWidth = 2
  ctx.stroke()
  y = cy + r + 40

  // 代表角色
  y += 20
  ctx.textAlign = 'left'
  ctx.fillStyle = '#fff'
  ctx.font = `bold 28px ${mono}`
  ctx.fillText('▸ 代表角色', 70, y)
  y += 44
  ctx.fillStyle = 'rgba(255,255,255,0.85)'
  ctx.font = `24px "PingFang SC","Microsoft YaHei",sans-serif`
  main.characters.forEach((c) => {
    ctx.fillText(`· ${c.name} ${c.work}`, 70, y)
    y += 40
  })

  // 关键指标
  y += 20
  ctx.fillStyle = '#fff'
  ctx.font = `bold 28px ${mono}`
  ctx.fillText('▸ 关键指标', 70, y)
  y += 44
  const keyInds = [
    ['LOVE POWER', indicators.lovePower],
    ['ROMANCE AWARENESS', indicators.romanceAwareness],
    ['EMOTIONAL DAMAGE', indicators.emotionalDamage],
    ['HAPPY ENDING RATE', indicators.happyEndingRate],
  ]
  keyInds.forEach(([label, val]) => {
    ctx.fillStyle = 'rgba(255,255,255,0.7)'
    ctx.font = `22px ${mono}`
    ctx.fillText(label, 70, y)
    ctx.fillStyle = main.color
    ctx.fillText(`${val}%`, 420, y)
    ctx.fillStyle = 'rgba(255,255,255,0.15)'
    ctx.fillRect(520, y - 16, 480, 20)
    ctx.fillStyle = main.color
    ctx.fillRect(520, y - 16, Math.round((480 * val) / 100), 20)
    y += 44
  })

  // 结局
  y += 20
  ctx.fillStyle = main.color
  ctx.font = `bold 30px ${mono}`
  ctx.fillText(`${ending.code} ${ending.name}`, W / 2, y)
  y += 46
  ctx.fillStyle = 'rgba(255,255,255,0.85)'
  ctx.font = `26px "PingFang SC","Microsoft YaHei",sans-serif`
  ctx.textAlign = 'center'
  const endLines = wrapText(ctx, ending.text, W - 140, 70)
  endLines.forEach((line) => {
    ctx.fillText(line, W / 2, y)
    y += 42
  })

  // 底部台词
  y = H - 140
  ctx.fillStyle = main.color
  ctx.font = `bold 30px "PingFang SC","Microsoft YaHei",sans-serif`
  ctx.textAlign = 'center'
  ctx.fillText(main.line, W / 2, y)
  y += 60
  ctx.fillStyle = 'rgba(255,255,255,0.5)'
  ctx.font = `20px ${mono}`
  ctx.fillText('本报告为娱乐性算法结果，不构成任何恋爱建议', W / 2, y)

  return canvas.toDataURL('image/png')
}

function wrapText(ctx, text, maxWidth, startX) {
  const chars = text.split('')
  const lines = []
  let line = ''
  for (const ch of chars) {
    if (ctx.measureText(line + ch).width > maxWidth && line) {
      lines.push(line)
      line = ch
    } else {
      line += ch
    }
  }
  if (line) lines.push(line)
  return lines
}
