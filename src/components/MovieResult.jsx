import { useMemo, useState } from 'react'
import { computeMovieReport } from '../movieData.js'

export default function MovieResult({ quiz, answers, stats, onRestart, onBack }) {
  const report = useMemo(() => computeMovieReport(quiz, answers), [quiz, answers])
  const { mainKey, subKey, scores, directorKey, endingKey } = report
  const main = quiz.results[mainKey]
  const sub = subKey ? quiz.results[subKey] : null
  const director = quiz.directors[directorKey]
  const ending = quiz.endings[endingKey]
  const [filmId] = useState(() => `FI-${Math.floor(10000 + Math.random() * 90000)}`)
  const [posterUrl, setPosterUrl] = useState(null)

  const runtime = 90 + Math.round((scores[mainKey] || 0) * 1.2)

  function generatePoster() {
    setPosterUrl(drawPoster({ main, sub, director, filmId, ending }))
  }
  function downloadPoster() {
    const a = document.createElement('a')
    a.href = posterUrl
    a.download = `LIFE_IS_A_MOVIE_${main.code.replace(/\s/g, '_')}.png`
    a.click()
  }

  return (
    <div className="movie-report">
      <div className="movie-poster-card" style={{ '--accent': main.color }}>
        <div className="movie-top">
          <span>LIFE IS A MOVIE</span>
          <span>OFFICIAL FILM PROFILE</span>
        </div>
        <div className="movie-id">FILM ID: {filmId}</div>

        <div className="movie-main">
          <div className="movie-genre" style={{ color: main.color }}>
            {main.code}
          </div>
          <div className="movie-genre-name">{main.name}</div>
          <div className="movie-title">{main.title}</div>
          {sub && <div className="movie-sub">SUB GENRE: {sub.code} · {sub.name}</div>}
        </div>

        <div className="movie-meta">
          <div className="movie-meta-row">
            <b>DIRECTOR</b>
            <span>{director.name}（{director.desc}）</span>
          </div>
          <div className="movie-meta-row">
            <b>RUNTIME</b>
            <span>{runtime} MIN</span>
          </div>
          <div className="movie-meta-row">
            <b>ENDING</b>
            <span>{ending.code} · {ending.name}</span>
          </div>
        </div>

        <div className="movie-section">
          <div className="movie-section-title">▸ 电影简介</div>
          <p className="movie-desc">{main.synopsis}</p>
        </div>

        <div className="movie-section">
          <div className="movie-section-title">▸ 主角性格</div>
          <p className="movie-desc">{main.desc}</p>
        </div>

        <div className="movie-section">
          <div className="movie-section-title">▸ 叙事风格</div>
          <ul className="movie-list">
            {main.features.map((f, i) => (
              <li key={i}>{f}</li>
            ))}
          </ul>
        </div>

        <div className="movie-section">
          <div className="movie-section-title">▸ 人生关键词</div>
          <p className="movie-desc">{main.keywords}</p>
        </div>

        <div className="movie-section">
          <div className="movie-section-title">▸ 隐藏矛盾</div>
          <p className="movie-desc">{main.conflict}</p>
        </div>

        <div className="movie-section">
          <div className="movie-section-title">▸ 经典桥段</div>
          <p className="movie-desc">{main.features.join(' ')}</p>
        </div>

        <div className="movie-section">
          <div className="movie-section-title">▸ 电影结尾</div>
          <p className="movie-desc">{main.ending}</p>
        </div>

        <div className="movie-section">
          <div className="movie-section-title">▸ 适合你的电影推荐</div>
          <div className="movie-films">
            {main.films.map((f) => (
              <span key={f} className="movie-film-tag">
                {f}
              </span>
            ))}
          </div>
        </div>

        <div className="movie-section">
          <div className="movie-section-title">▸ 十维属性分布</div>
          <RadarChart scores={scores} results={quiz.results} color={main.color} />
        </div>

        <div className="movie-ending">
          <div className="movie-ending-code" style={{ color: main.color }}>
            {ending.code} · {ending.name}
          </div>
          <p className="movie-ending-text">{ending.text}</p>
        </div>

        <div className="movie-line" style={{ color: main.color }}>
          {main.line}
        </div>

        <div className="movie-actions">
          <button className="movie-btn primary" onClick={generatePoster}>
            [ DOWNLOAD POSTER ]
          </button>
          <button className="movie-btn" onClick={onRestart}>
            [ RESTART ]
          </button>
          <button className="movie-btn" onClick={onBack}>
            [ 返回列表 ]
          </button>
        </div>
      </div>

      {posterUrl && (
        <div className="poster-modal" onClick={() => setPosterUrl(null)}>
          <div className="poster-box" onClick={(e) => e.stopPropagation()}>
            <img src={posterUrl} alt="人生电影海报" />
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
    <svg viewBox="0 0 240 220" className="movie-radar">
      {[0.25, 0.5, 0.75, 1].map((ratio) => (
        <polygon key={ratio} points={gridPoly(ratio)} fill="none" stroke="rgba(0,0,0,0.12)" />
      ))}
      {keys.map((_, i) => {
        const [x, y] = pt(i, 1)
        return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="rgba(0,0,0,0.12)" />
      })}
      <polygon points={dataPoly} fill={color + '44'} stroke={color} strokeWidth="2" />
      {keys.map((k, i) => {
        const [x, y] = pt(i, 1.18)
        return (
          <text key={k} x={x} y={y} textAnchor="middle" className="movie-radar-label">
            {results[k].code.split(' ')[0]}
          </text>
        )
      })}
    </svg>
  )
}

function drawPoster({ main, sub, director, filmId, ending }) {
  const W = 1080
  const H = 1500
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')

  // 胶片米白背景
  ctx.fillStyle = '#ece4d4'
  ctx.fillRect(0, 0, W, H)
  // 胶片颗粒（噪点）
  for (let i = 0; i < 4000; i++) {
    ctx.fillStyle = `rgba(0,0,0,${Math.random() * 0.06})`
    ctx.fillRect(Math.random() * W, Math.random() * H, 2, 2)
  }

  // 上下胶片齿孔
  ctx.fillStyle = '#1a1a1a'
  for (let x = 40; x < W; x += 80) {
    ctx.fillRect(x, 0, 40, 28)
    ctx.fillRect(x, H - 28, 40, 28)
  }

  // 边框
  ctx.strokeStyle = '#5a3a2a'
  ctx.lineWidth = 6
  ctx.strokeRect(36, 36, W - 72, H - 72)

  let y = 120
  ctx.textAlign = 'center'
  ctx.fillStyle = '#5a3a2a'
  ctx.font = 'bold 34px "Georgia", serif'
  ctx.fillText('LIFE IS A MOVIE', W / 2, y)
  y += 40
  ctx.fillStyle = '#8a6a4a'
  ctx.font = '20px "Georgia", serif'
  ctx.fillText('OFFICIAL FILM PROFILE · INTERNATIONAL HUMAN FILM FESTIVAL', W / 2, y)

  y += 80
  ctx.strokeStyle = '#5a3a2a'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(120, y)
  ctx.lineTo(W - 120, y)
  ctx.stroke()

  y += 90
  ctx.fillStyle = main.color
  ctx.font = 'bold 76px "Georgia", serif'
  ctx.fillText(main.code, W / 2, y)
  y += 52
  ctx.fillStyle = '#1a1a1a'
  ctx.font = 'bold 48px "PingFang SC","Microsoft YaHei",sans-serif'
  ctx.fillText(main.name, W / 2, y)
  y += 50
  ctx.fillStyle = '#5a3a2a'
  ctx.font = '30px "PingFang SC","Microsoft YaHei",sans-serif'
  const titleLines = wrapText(ctx, main.title, W - 240, W / 2)
  titleLines.forEach((line) => {
    ctx.fillText(line, W / 2, y)
    y += 42
  })

  if (sub) {
    y += 20
    ctx.fillStyle = '#8a6a4a'
    ctx.font = '24px "Georgia", serif'
    ctx.fillText(`SUB GENRE: ${sub.code} · ${sub.name}`, W / 2, y)
  }

  y += 50
  ctx.textAlign = 'left'
  ctx.fillStyle = '#1a1a1a'
  ctx.font = 'bold 26px "Georgia", serif'
  ctx.fillText('▸ 导演', 120, y)
  y += 40
  ctx.fillStyle = '#5a3a2a'
  ctx.font = '26px "PingFang SC","Microsoft YaHei",sans-serif'
  ctx.fillText(`${director.name} — ${director.desc}`, 120, y)

  y += 50
  ctx.fillStyle = '#1a1a1a'
  ctx.font = 'bold 26px "Georgia", serif'
  ctx.fillText('▸ 电影简介', 120, y)
  y += 40
  ctx.fillStyle = '#3a3a3a'
  ctx.font = '24px "PingFang SC","Microsoft YaHei",sans-serif'
  const synLines = wrapText(ctx, main.synopsis, W - 240, 120)
  synLines.forEach((line) => {
    ctx.fillText(line, 120, y)
    y += 40
  })

  y += 40
  ctx.fillStyle = '#1a1a1a'
  ctx.font = 'bold 26px "Georgia", serif'
  ctx.fillText('▸ 推荐影片', 120, y)
  y += 44
  ctx.fillStyle = '#5a3a2a'
  ctx.font = '26px "PingFang SC","Microsoft YaHei",sans-serif'
  main.films.forEach((f) => {
    ctx.fillText(`· ${f}`, 120, y)
    y += 42
  })

  y += 30
  ctx.fillStyle = '#1a1a1a'
  ctx.font = 'bold 26px "Georgia", serif'
  ctx.fillText('▸ 结局', 120, y)
  y += 40
  ctx.fillStyle = main.color
  ctx.font = 'bold 28px "Georgia", serif'
  ctx.fillText(`${ending.code} · ${ending.name}`, 120, y)
  y += 40
  ctx.fillStyle = '#3a3a3a'
  ctx.font = '24px "PingFang SC","Microsoft YaHei",sans-serif'
  const endLines = wrapText(ctx, ending.text, W - 240, 120)
  endLines.forEach((line) => {
    ctx.fillText(line, 120, y)
    y += 40
  })

  y = H - 160
  ctx.textAlign = 'center'
  ctx.fillStyle = main.color
  ctx.font = 'bold 30px "PingFang SC","Microsoft YaHei",sans-serif'
  const quoteLines = wrapText(ctx, main.line, W - 240, W / 2)
  quoteLines.forEach((line) => {
    ctx.fillText(line, W / 2, y)
    y += 42
  })

  y += 30
  ctx.fillStyle = '#8a6a4a'
  ctx.font = '18px "Georgia", serif'
  ctx.fillText(`FILM ID: ${filmId}`, W / 2, y)
  y += 34
  ctx.fillText('★ 官方入选 · 国际人生电影节', W / 2, y)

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
