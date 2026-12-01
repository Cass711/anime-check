import { useEffect, useMemo, useState } from 'react'
import { computeErrorReport, metricComment, pick, ERROR_METRICS } from '../errorData.js'

export default function ErrorResult({ quiz, answers, stats, onRestart, onBack }) {
  const report = useMemo(() => computeErrorReport(quiz, answers), [quiz, answers])
  const { mainKey, subKey, hiddenKey, metrics } = report
  const main = quiz.results[mainKey]
  const sub = subKey ? quiz.results[subKey] : null
  const hidden = hiddenKey ? quiz.hidden[hiddenKey] : null
  const [userId] = useState(() => `2026-${Math.floor(10000 + Math.random() * 90000)}`)
  const [diagnosing, setDiagnosing] = useState(true)
  const [posterUrl, setPosterUrl] = useState(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setDiagnosing(false), 1600)
    return () => clearTimeout(t)
  }, [])

  const shareText = `系统检测结果：${main.code}。我的人生不是没有运行，只是${main.keywords.split('·')[0].trim()}。你的精神系统又是哪种故障？→ ERROR 404: HUMAN NOT FOUND`

  function copyResult() {
    navigator.clipboard?.writeText(shareText).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  function generatePoster() {
    setPosterUrl(drawPoster({ main, sub, metrics, userId }))
  }
  function downloadPoster() {
    const a = document.createElement('a')
    a.href = posterUrl
    a.download = `ERROR_${main.code.replace(/\s/g, '_')}.png`
    a.click()
  }

  if (diagnosing) {
    return (
      <div className="err-card err-diag">
        <div className="err-diag-text">RUNNING SYSTEM DIAGNOSTIC…</div>
        <div className="err-diag-bar">
          <div className="err-diag-fill" />
        </div>
        <div className="err-diag-sub">SCANNING HUMAN PERSONALITY…</div>
      </div>
    )
  }

  return (
    <div className="err-report">
      <div className="err-card" style={{ '--accent': main.color }}>
        <div className="err-titlebar">
          <span>SYSTEM DIAGNOSTIC REPORT</span>
          <span className="err-x">✕</span>
        </div>

        <div className="err-head">
          <div className="err-user-id">USER ID: {userId}</div>
          <div className="err-code" style={{ color: main.color }}>
            {main.code}
          </div>
          <div className="err-name">{main.name}</div>
          <div className="err-personality">
            PERSONALITY TYPE: {main.personality}
          </div>
          <div className="err-status">
            SYSTEM STATUS: <span style={{ color: main.color }}>UNSTABLE</span>
          </div>
          {sub && (
            <div className="err-sub">
              SECONDARY FAULT: {sub.code} · {sub.personality}
            </div>
          )}
        </div>

        {hidden && (
          <div className="err-hidden">
            <div className="err-hidden-code">⚠ HIDDEN RESULT DETECTED</div>
            <div className="err-hidden-name">
              {hidden.code} — {hidden.name}
            </div>
            <p>{hidden.text}</p>
            <div className="err-hidden-stop">{hidden.stop}</div>
          </div>
        )}

        <div className="err-section">
          <div className="err-section-title">▚ 核心人格分析</div>
          <div className="err-kv">
            <div className="err-kv-row"><b>核心特征</b>{main.core}</div>
            <div className="err-kv-row"><b>思维方式</b>{main.thinking}</div>
            <div className="err-kv-row"><b>情绪处理</b>{main.emotion}</div>
            <div className="err-kv-row"><b>社交模式</b>{main.social}</div>
            <div className="err-kv-row"><b>你的优势</b>{main.strength}</div>
            <div className="err-kv-row"><b>潜在问题</b>{main.weakness}</div>
            <div className="err-kv-row"><b>别人眼中的你</b>{main.othersView}</div>
            <div className="err-kv-row"><b>你可能没意识到</b>{main.blindSpot}</div>
          </div>
        </div>

        <div className="err-section">
          <div className="err-section-title">▚ 系统指标</div>
          <div className="err-metrics">
            {ERROR_METRICS.map((m) => {
              const v = metrics[m.key]
              return (
                <div className="err-metric" key={m.key}>
                  <div className="err-metric-head">
                    <span className="err-metric-label">
                      {m.label} <i>{m.zh}</i>
                    </span>
                    <span className="err-metric-val" style={{ color: main.color }}>
                      {v}
                    </span>
                  </div>
                  <div className="err-metric-track">
                    <div className="err-metric-fill" style={{ width: `${v}%`, background: main.color }} />
                  </div>
                  <div className="err-metric-comment">{metricComment(m.key, v)}</div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="err-section">
          <div className="err-section-title">▚ 典型表现</div>
          <ul className="err-list">
            {main.symptoms.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>

        <div className="err-section">
          <div className="err-section-title">▚ 系统诊断</div>
          <div className="err-diag-lines">
            {main.diag.map((l, i) => (
              <div key={i}>&gt; {l}</div>
            ))}
          </div>
        </div>

        <div className="err-section">
          <div className="err-section-title">▚ 维修建议</div>
          <ol className="err-list">
            {main.tips.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ol>
        </div>

        <div className="err-warn" style={{ color: main.color }}>
          {main.warn}
        </div>

        <div className="err-actions">
          <button className="err-btn primary" onClick={generatePoster}>
            [ DOWNLOAD REPORT ]
          </button>
          <button className="err-btn" onClick={copyResult}>
            {copied ? '[ COPIED ✓ ]' : '[ COPY RESULT ]'}
          </button>
          <button className="err-btn" onClick={onRestart}>
            [ TEST AGAIN ]
          </button>
          <button className="err-btn" onClick={onBack}>
            [ 返回列表 ]
          </button>
        </div>

        <div className="err-disclaimer">本测试为娱乐性虚构诊断，不代表真实心理测量。</div>
      </div>

      {posterUrl && (
        <div className="poster-modal" onClick={() => setPosterUrl(null)}>
          <div className="poster-box" onClick={(e) => e.stopPropagation()}>
            <img src={posterUrl} alt="诊断报告海报" />
            <div className="poster-actions">
              <button className="btn primary" onClick={downloadPoster}>
                下载保存
              </button>
              <button className="btn ghost" onClick={() => setPosterUrl(null)}>
                关闭
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function drawPoster({ main, sub, metrics, userId }) {
  const W = 1080
  const H = 1350
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')
  ctx.imageSmoothingEnabled = false
  const mono = '"Courier New", Consolas, monospace'

  ctx.fillStyle = '#05070f'
  ctx.fillRect(0, 0, W, H)
  // 扫描线
  ctx.fillStyle = 'rgba(255,255,255,0.03)'
  for (let y = 0; y < H; y += 4) ctx.fillRect(0, y, W, 1)
  // 网格
  ctx.strokeStyle = 'rgba(90,209,255,0.06)'
  for (let x = 0; x < W; x += 60) {
    ctx.beginPath()
    ctx.moveTo(x, 0)
    ctx.lineTo(x, H)
    ctx.stroke()
  }
  for (let y = 0; y < H; y += 60) {
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(W, y)
    ctx.stroke()
  }

  let y = 110
  ctx.textAlign = 'center'
  ctx.fillStyle = '#5ad1ff'
  ctx.font = `bold 40px ${mono}`
  ctx.fillText('SYSTEM DIAGNOSTIC REPORT', W / 2, y)
  y += 46
  ctx.fillStyle = 'rgba(255,255,255,0.55)'
  ctx.font = `22px ${mono}`
  ctx.fillText(`USER ID: ${userId}`, W / 2, y)

  y += 70
  ctx.strokeStyle = main.color
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.moveTo(70, y)
  ctx.lineTo(W - 70, y)
  ctx.stroke()

  y += 110
  ctx.fillStyle = main.color
  ctx.font = `bold 92px ${mono}`
  ctx.fillText(main.code, W / 2, y)
  y += 52
  ctx.fillStyle = '#fff'
  ctx.font = `bold 48px ${mono}`
  ctx.fillText(main.name, W / 2, y)
  y += 56
  ctx.fillStyle = main.color
  ctx.font = `36px "PingFang SC","Microsoft YaHei",sans-serif`
  ctx.fillText(main.personality, W / 2, y)

  if (sub) {
    y += 50
    ctx.fillStyle = 'rgba(255,255,255,0.6)'
    ctx.font = `24px ${mono}`
    ctx.fillText(`SECONDARY: ${sub.code} · ${sub.personality}`, W / 2, y)
  }

  y += 70
  ctx.textAlign = 'left'
  ctx.fillStyle = '#fff'
  ctx.font = `bold 26px ${mono}`
  ctx.fillText('▚ 核心指标', 70, y)
  y += 46
  const keyMetrics = [
    ['CPU USAGE', metrics.cpuUsage],
    ['SOCIAL BATTERY', metrics.socialBattery],
    ['BUG COUNT', metrics.bugCount],
    ['RECOVERY TIME', metrics.recoveryTime],
  ]
  keyMetrics.forEach(([label, val]) => {
    ctx.fillStyle = 'rgba(255,255,255,0.7)'
    ctx.font = `22px ${mono}`
    ctx.fillText(label, 70, y)
    ctx.fillStyle = main.color
    ctx.fillText(`${val}`, 420, y)
    ctx.fillStyle = 'rgba(255,255,255,0.15)'
    ctx.fillRect(500, y - 16, 500, 20)
    ctx.fillStyle = main.color
    ctx.fillRect(500, y - 16, Math.round((500 * val) / 100), 20)
    y += 46
  })

  y += 30
  ctx.fillStyle = '#fff'
  ctx.font = `bold 26px ${mono}`
  ctx.fillText('▚ 系统警告', 70, y)
  y += 46
  ctx.fillStyle = main.color
  ctx.font = `28px ${mono}`
  const warnLines = wrapText(ctx, main.warn, W - 140, 70)
  warnLines.forEach((line) => {
    ctx.fillText(line, 70, y)
    y += 44
  })

  y += 40
  ctx.fillStyle = 'rgba(255,255,255,0.8)'
  ctx.font = `26px "PingFang SC","Microsoft YaHei",sans-serif`
  const descLines = wrapText(ctx, main.desc, W - 140, 70)
  descLines.forEach((line) => {
    ctx.fillText(line, 70, y)
    y += 42
  })

  y = H - 120
  ctx.textAlign = 'center'
  ctx.fillStyle = '#5ad1ff'
  ctx.font = `bold 26px ${mono}`
  ctx.fillText('ERROR 404: HUMAN NOT FOUND', W / 2, y)
  y += 48
  ctx.fillStyle = 'rgba(255,255,255,0.5)'
  ctx.font = `20px ${mono}`
  ctx.fillText('本报告为娱乐性虚构诊断', W / 2, y)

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
