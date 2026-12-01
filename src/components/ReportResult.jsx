import { useMemo, useState } from 'react'
import { pick } from '../quizData.js'

const GENERIC_LABELS = [
  { key: 'anime', label: '二次元浓度', desc: '不符合普通人类精神运行方式的程度' },
  { key: 'contrast', label: '反差指数', desc: '表面表现与内心实际想法之间的差距' },
  { key: 'chuuni', label: '中二指数', desc: '脑内世界的戏剧化程度' },
  { key: 'social', label: '社交电量', desc: '社交能量的消耗速度' },
  { key: 'moe', label: '萌点危险等级', desc: '你在不经意间让人不设防的概率' },
]

function jitter(v) {
  const n = Math.round(v + (Math.random() * 6 - 3))
  return Math.max(0, Math.min(100, n))
}

function MetricBar({ label, value, color, desc }) {
  return (
    <div className="metric">
      <div className="metric-head">
        <span className="metric-label">{label}</span>
        <span className="metric-value" style={{ color }}>
          {value}%
        </span>
      </div>
      <div className="metric-track">
        <div className="metric-fill" style={{ width: `${value}%`, background: color }} />
      </div>
      {desc && <div className="metric-desc">{desc}</div>}
    </div>
  )
}

export default function ReportResult({ quiz, result, subResult, scores, total, stats, onRestart, onBack }) {
  const [reportNo] = useState(() => String(Math.floor(100000 + Math.random() * 900000)))
  const [egg] = useState(() => pick(quiz.endingEggs))
  const [posterUrl, setPosterUrl] = useState(null)

  // 指标值：预设值 + 随机微调，让每次结果略有不同
  const metrics = useMemo(() => result.metrics.map((m) => ({ ...m, value: jitter(m.value) })), [result])
  const generic = useMemo(
    () => GENERIC_LABELS.map((g) => ({ ...g, value: jitter(result.generic[g.key]) })),
    [result],
  )

  const matchRate = Math.round((scores[result ? Object.keys(quiz.results).find((k) => quiz.results[k] === result) : 0] / total) * 100)
  const dateStr = new Date().toLocaleDateString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit' })

  function generatePoster() {
    const url = drawPoster({ result, subResult, reportNo, metrics, generic, matchRate, dateStr })
    setPosterUrl(url)
  }

  function downloadPoster() {
    const a = document.createElement('a')
    a.href = posterUrl
    a.download = `精神内核鉴定报告_${result.code}.png`
    a.click()
  }

  return (
    <div className="report">
      <div className="report-card" style={{ borderTopColor: result.color }}>
        <div className="report-topline">
          <span>NERV 非官方附属机构</span>
          <span>二次元精神研究所 · 人格异常鉴定部门</span>
        </div>

        <div className="report-id-row">
          <span className="report-no">【鉴定报告 NO.{reportNo}】</span>
          <span className="report-date">{dateStr}</span>
        </div>
        <div className="report-object">对象：未知人类（性别未注明，精神状态待定）</div>
        <div className="report-object">本所已累计鉴定样本：{stats.total} 例</div>

        <div className="report-main">
          <div className="report-code" style={{ color: result.color }}>
            {result.name} · {result.code}
          </div>
          <div className="report-fullname">{result.fullName}</div>
          {subResult && (
            <div className="report-sub">
              伴随异常：{subResult.name}（{subResult.code}）
            </div>
          )}
        </div>

        <div className="report-tags">
          <span className="tag">危险等级：{result.danger}</span>
          <span className="tag">专属称号：{result.title}</span>
          <span className="tag">检测匹配度：{matchRate}%</span>
        </div>

        <div className="report-section">
          <div className="report-section-title">▲ 核心指标检测</div>
          {metrics.map((m) => (
            <MetricBar key={m.label} label={m.label} value={m.value} color={result.color} />
          ))}
        </div>

        <div className="report-section">
          <div className="report-section-title">▲ 精神内核综合指标</div>
          {generic.map((g) => (
            <MetricBar key={g.key} label={g.label} value={g.value} color="#6c5ce7" desc={g.desc} />
          ))}
        </div>

        <div className="report-section">
          <div className="report-section-title">▲ 典型症状</div>
          <ul className="symptom-list">
            {result.symptoms.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>

        <div className="report-section">
          <div className="report-section-title">▲ 鉴定结论</div>
          <p className="report-conclusion">{result.conclusion}</p>
        </div>

        <div className="report-section">
          <div className="report-section-title">▲ 建议治疗方案</div>
          <p className="report-treatment">{result.treatment}</p>
        </div>

        <div className="report-egg">「{egg}」</div>

        <div className="report-actions">
          <button className="btn primary" onClick={generatePoster}>
            生成分享海报
          </button>
          <button className="btn ghost" onClick={onRestart}>
            再测一次
          </button>
          <button className="btn ghost" onClick={onBack}>
            换个测试
          </button>
        </div>
      </div>

      {posterUrl && (
        <div className="poster-modal" onClick={() => setPosterUrl(null)}>
          <div className="poster-box" onClick={(e) => e.stopPropagation()}>
            <img src={posterUrl} alt="鉴定报告海报" />
            <div className="poster-actions">
              <button className="btn primary" onClick={downloadPoster}>
                下载保存
              </button>
              <button className="btn ghost" onClick={() => setPosterUrl(null)}>
                关闭
              </button>
            </div>
            <p className="hint">长按图片或点下载，即可保存发到朋友圈 / 小红书 / 微博</p>
          </div>
        </div>
      )}
    </div>
  )
}

// —— 分享海报绘制（像素风 canvas 1080×1440） ——
function drawPoster({ result, subResult, reportNo, metrics, generic, matchRate, dateStr }) {
  const W = 1080
  const H = 1440
  const PX = 24
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')
  ctx.imageSmoothingEnabled = false
  const mono = '"Courier New", Consolas, monospace'

  // 背景
  ctx.fillStyle = '#0b0e1a'
  ctx.fillRect(0, 0, W, H)

  // 像素点阵网格
  ctx.fillStyle = 'rgba(255,255,255,0.045)'
  for (let gx = 0; gx < W; gx += PX) {
    for (let gy = 0; gy < H; gy += PX) {
      if ((gx / PX + gy / PX) % 2 === 0) ctx.fillRect(gx, gy, PX - 1, PX - 1)
    }
  }

  // 像素外边框（直角双线）
  ctx.fillStyle = result.color
  ctx.fillRect(0, 0, W, 10)
  ctx.fillRect(0, H - 10, W, 10)
  ctx.fillRect(0, 0, 10, H)
  ctx.fillRect(W - 10, 0, 10, H)

  ctx.fillStyle = '#333a55'
  ctx.fillRect(28, 28, W - 56, 4)
  ctx.fillRect(28, H - 32, W - 56, 4)
  ctx.fillRect(28, 28, 4, H - 56)
  ctx.fillRect(W - 32, 28, 4, H - 56)

  // 四角像素装饰
  drawPixelCorner(ctx, 10, 10, PX, result.color)
  drawPixelCorner(ctx, W - 10 - PX, 10, PX, result.color)
  drawPixelCorner(ctx, 10, H - 10 - PX, PX, result.color)
  drawPixelCorner(ctx, W - 10 - PX, H - 10 - PX, PX, result.color)

  // 顶部机构名
  let y = 130
  ctx.textAlign = 'center'
  ctx.fillStyle = result.color
  ctx.font = `bold 30px ${mono}`
  ctx.fillText('NERV 非官方附属机构', W / 2, y)
  y += 46
  ctx.fillStyle = 'rgba(255,255,255,0.7)'
  ctx.font = `22px ${mono}`
  ctx.fillText('二次元精神研究所 · 人格异常鉴定部门', W / 2, y)

  // 标题
  y += 96
  ctx.fillStyle = '#ffffff'
  ctx.font = `bold 58px ${mono}`
  ctx.fillText('人类精神内核鉴定报告', W / 2, y)

  y += 58
  ctx.fillStyle = 'rgba(255,255,255,0.6)'
  ctx.font = `26px ${mono}`
  ctx.fillText(`NO.${reportNo} · ${dateStr}`, W / 2, y)

  // 像素分隔线
  y += 44
  drawPixelDivider(ctx, 60, W - 60, y, result.color)

  // 主属性
  y += 100
  ctx.fillStyle = result.color
  ctx.font = `bold 88px ${mono}`
  ctx.fillText(result.name, W / 2, y)
  y += 54
  ctx.fillStyle = '#ffffff'
  ctx.font = `36px ${mono}`
  ctx.fillText(`${result.code} ${result.fullName}`, W / 2, y)

  if (subResult) {
    y += 58
    ctx.fillStyle = 'rgba(255,255,255,0.75)'
    ctx.font = `28px ${mono}`
    ctx.fillText(`伴随异常: ${subResult.name} ${subResult.code}`, W / 2, y)
  }

  y += 56
  ctx.fillStyle = 'rgba(255,255,255,0.8)'
  ctx.font = `26px ${mono}`
  ctx.fillText(`危险等级 ${result.danger} | 称号 ${result.title}`, W / 2, y)

  // 代表角色
  y += 72
  ctx.textAlign = 'left'
  ctx.fillStyle = '#ffffff'
  ctx.font = `bold 30px ${mono}`
  ctx.fillText('> 代表动漫角色', 60, y)
  y += 50
  ctx.fillStyle = 'rgba(255,255,255,0.85)'
  ctx.font = `26px ${mono}`
  result.characters.forEach((c) => {
    ctx.fillText(`· ${c.name} ${c.work}`, 60, y)
    y += 46
  })

  // 关键数值（像素分段条）
  y += 44
  ctx.fillStyle = '#ffffff'
  ctx.font = `bold 30px ${mono}`
  ctx.fillText('> 关键属性数值', 60, y)
  y += 50
  const keyMetrics = [
    ...metrics.slice(0, 3),
    generic.find((g) => g.key === 'anime'),
    generic.find((g) => g.key === 'contrast'),
    generic.find((g) => g.key === 'moe'),
  ].filter(Boolean)
  keyMetrics.forEach((m) => {
    ctx.fillStyle = 'rgba(255,255,255,0.75)'
    ctx.font = `24px ${mono}`
    ctx.fillText(m.label, 60, y)
    ctx.fillStyle = result.color
    ctx.fillText(`${m.value}%`, 330, y)
    drawPixelBar(ctx, 460, y - 18, 560, 22, m.value, result.color)
    y += 50
  })

  // 结论
  y += 44
  ctx.fillStyle = '#ffffff'
  ctx.font = `bold 30px ${mono}`
  ctx.fillText('> 鉴定结论', 60, y)
  y += 42
  ctx.fillStyle = 'rgba(255,255,255,0.85)'
  ctx.font = `24px ${mono}`
  const lines = wrapText(ctx, result.conclusion, W - 120, 60)
  lines.forEach((line) => {
    ctx.fillText(line, 60, y)
    y += 40
  })

  // 底部
  y = H - 130
  drawPixelDivider(ctx, 60, W - 60, y, '#333a55')
  y += 54
  ctx.textAlign = 'center'
  ctx.fillStyle = 'rgba(255,255,255,0.55)'
  ctx.font = `22px ${mono}`
  ctx.fillText('本报告不具备任何医学参考价值 · 但你最好看看', W / 2, y)
  y += 52
  ctx.fillStyle = result.color
  ctx.font = `bold 28px ${mono}`
  ctx.fillText('二次元萌属性异常鉴定中心', W / 2, y)

  // 像素印章（方形）
  drawPixelStamp(ctx, W - 170, H - 250, result.color)

  return canvas.toDataURL('image/png')
}

function drawPixelCorner(ctx, x, y, size, color) {
  ctx.fillStyle = color
  ctx.fillRect(x, y, size, size)
  ctx.fillRect(x + size, y, size, size)
  ctx.fillRect(x, y + size, size, size)
}

function drawPixelDivider(ctx, x1, x2, y, color) {
  const PX = 24
  ctx.fillStyle = color
  for (let x = x1; x < x2 - PX / 2; x += PX) {
    ctx.fillRect(x, y, PX / 2, 4)
  }
}

function drawPixelBar(ctx, x, y, w, h, value, color) {
  const segs = 20
  const segW = w / segs
  const filled = Math.max(0, Math.min(segs, Math.round((segs * value) / 100)))
  ctx.fillStyle = 'rgba(255,255,255,0.12)'
  ctx.fillRect(x, y, w, h)
  ctx.fillStyle = color
  for (let i = 0; i < filled; i++) {
    ctx.fillRect(x + i * segW + 1, y + 1, segW - 2, h - 2)
  }
}

function drawPixelStamp(ctx, cx, cy, color) {
  const s = 150
  ctx.fillStyle = color
  ctx.fillRect(cx - s / 2, cy - s / 2, s, 6)
  ctx.fillRect(cx - s / 2, cy + s / 2 - 6, s, 6)
  ctx.fillRect(cx - s / 2, cy - s / 2, 6, s)
  ctx.fillRect(cx + s / 2 - 6, cy - s / 2, 6, s)
  ctx.fillRect(cx - s / 2 + 18, cy - s / 2 + 18, s - 36, 4)
  ctx.fillRect(cx - s / 2 + 18, cy + s / 2 - 22, s - 36, 4)
  ctx.fillRect(cx - s / 2 + 18, cy - s / 2 + 18, 4, s - 36)
  ctx.fillRect(cx + s / 2 - 22, cy - s / 2 + 18, 4, s - 36)
  ctx.fillStyle = color
  ctx.textAlign = 'center'
  ctx.font = 'bold 34px "Courier New", monospace'
  ctx.fillText('异常', cx, cy - 10)
  ctx.fillText('确认', cx, cy + 30)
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
