import { useState } from 'react'
import { GAMES, recordPlay } from '../../games.js'
import { BOT_QUESTIONS, DIFFICULTY_LABEL, DIFFICULTY_COLOR } from '../../botData.js'
import GameShell from './GameShell.jsx'
import { COPY } from '../../copy.js'

const game = GAMES.find((g) => g.id === 'humanorbot')
const ROUND_SIZE = 10

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// —— 像素头像 ——
const HUMAN_AVATAR = [
  '..HHHH..',
  '.HHHHHH.',
  '.HFFFFH.',
  '.HFEEFH.',
  '.HFFFFH.',
  '.HFMMFH.',
  '.HFFFFH.',
  '..FFFF..',
]

const QUESTION_AVATAR = [
  '..XXXX..',
  '.XX..XX.',
  '.....XX.',
  '....XX..',
  '...XX...',
  '...XX...',
  '........',
  '...XX...',
]

const AVATAR_COLOR = {
  H: '#3a3a5c',
  F: '#ffd9b3',
  E: '#17172b',
  M: '#17172b',
  X: '#a78bfa',
}

function Avatar({ type }) {
  const grid = type === 'you' ? HUMAN_AVATAR : QUESTION_AVATAR
  return (
    <svg width="32" height="32" viewBox="0 0 8 8" shapeRendering="crispEdges" className="hob-avatar">
      {grid.map((row, y) =>
        row.split('').map((cell, x) => {
          if (cell === '.') return null
          return <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={AVATAR_COLOR[cell]} />
        }),
      )}
    </svg>
  )
}

export default function HumanOrBot({ onBack }) {
  const [round, setRound] = useState(null)
  const [index, setIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [maxStreak, setMaxStreak] = useState(0)
  const [correct, setCorrect] = useState(0)
  const [wrong, setWrong] = useState(0)
  const [picked, setPicked] = useState(null)
  const [report, setReport] = useState(null)

  function start() {
    setRound(shuffle(BOT_QUESTIONS).slice(0, ROUND_SIZE))
    setIndex(0)
    setScore(0)
    setStreak(0)
    setMaxStreak(0)
    setCorrect(0)
    setWrong(0)
    setPicked(null)
    setReport(null)
  }

  const q = round ? round[index] : null

  function pick(choice) {
    if (picked || !q) return
    setPicked(choice)
    if (choice === q.answer) {
      const newStreak = streak + 1
      setStreak(newStreak)
      setMaxStreak((m) => Math.max(m, newStreak))
      const bonus = newStreak > 1 ? (newStreak - 1) * 2 : 0
      setScore((s) => s + 10 + bonus)
      setCorrect((c) => c + 1)
    } else {
      setStreak(0)
      setWrong((w) => w + 1)
    }
  }

  function next() {
    if (index + 1 >= round.length) {
      finish()
    } else {
      setIndex(index + 1)
      setPicked(null)
    }
  }

  function finish() {
    const acc = Math.round((correct / ROUND_SIZE) * 100)
    recordPlay('humanorbot', score)
    setReport({ acc, correct, wrong, maxStreak, score })
  }

  function share() {
    const text = `我在 404 HUMAN NOT FOUND 的「HUMAN OR BOT」里得分 ${report.score}（准确率 ${report.acc}%，最高连击 ${report.maxStreak}）。你能分辨人类和 AI 吗？`
    if (navigator.share) {
      navigator.share({ text }).catch(() => {})
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => alert('结果已复制，去粘贴分享吧'))
    } else {
      alert(text)
    }
  }

  // —— 结果报告 ——
  if (report) {
    const verdict =
      report.acc <= 30
        ? '你可能需要重新认识人类。'
        : report.acc <= 60
          ? '你开始怀疑所有人了。'
          : report.acc <= 80
            ? '不错，你拥有一定的数字直觉。'
            : '你是人类识别专家。或者你本身就是机器人？'
    return (
      <GameShell game={game} onBack={onBack} rules={COPY.games.humanorbot.rules}>
        <div className="game-stage hob">
          <div className="hob-report-title">HUMAN DETECTION REPORT</div>
          <div className="hob-stats">
            <div className="hob-stat">
              <span className="hob-stat-v">{report.score}</span>
              <span className="hob-stat-k">SCORE</span>
            </div>
            <div className="hob-stat">
              <span className="hob-stat-v">{report.acc}%</span>
              <span className="hob-stat-k">ACCURACY</span>
            </div>
            <div className="hob-stat">
              <span className="hob-stat-v">
                {report.correct}/{ROUND_SIZE}
              </span>
              <span className="hob-stat-k">CORRECT</span>
            </div>
            <div className="hob-stat">
              <span className="hob-stat-v">{report.maxStreak}</span>
              <span className="hob-stat-k">MAX STREAK</span>
            </div>
          </div>
          <div className="hob-verdict">「{verdict}」</div>
          <div className="game-actions">
            <button className="btn primary" onClick={start}>
              ▸ 重新挑战
            </button>
            <button className="btn ghost" onClick={share}>
              ▸ 分享结果
            </button>
            <button className="btn ghost" onClick={onBack}>
              ← 返回大厅
            </button>
          </div>
        </div>
      </GameShell>
    )
  }

  // —— 开始页 ——
  if (!round) {
    return (
      <GameShell game={game} onBack={onBack} rules={COPY.games.humanorbot.rules}>
        <div className="game-stage hob">
          <div className="hob-subtitle">CAN YOU TELL THE DIFFERENCE?</div>
          <div className="hob-intro">
            <p>你将看到 10 段聊天记录，判断对方是真实人类（HUMAN）还是人工智能（BOT）。</p>
            <p>每答对一题 +10 分，连续答对有连击加成。</p>
            <p className="hob-note">⚠ 娱乐性推理游戏，不构成真实 AI 检测依据。</p>
          </div>
          <button className="btn primary big" onClick={start}>
            ▸ START DETECTION
          </button>
        </div>
      </GameShell>
    )
  }

  // —— 答题页 ——
  return (
    <GameShell game={game} onBack={onBack} rules={COPY.games.humanorbot.rules}>
      <div className="game-stage hob">
        <div className="hob-top">
          <span className="hob-progress">
            Q {index + 1}/{ROUND_SIZE}
          </span>
          <span className="hob-diff" style={{ color: DIFFICULTY_COLOR[q.difficulty] }}>
            [{DIFFICULTY_LABEL[q.difficulty]}]
          </span>
          <span className="hob-score">SCORE {score}</span>
          <span className="hob-streak">STREAK {streak}</span>
        </div>

        <div className="hob-chat">
          {q.chat.map((m, i) => (
            <div key={i} className={`hob-msg ${m.from === 'you' ? 'you' : 'them'}`}>
              {m.from === 'them' && <Avatar type="them" />}
              <div className="hob-bubble">{m.text}</div>
              {m.from === 'you' && <Avatar type="you" />}
            </div>
          ))}
        </div>

        {!picked ? (
          <div className="hob-actions">
            <button className="hob-btn human" onClick={() => pick('human')}>
              HUMAN
            </button>
            <button className="hob-btn bot" onClick={() => pick('bot')}>
              BOT
            </button>
          </div>
        ) : (
          <div className="hob-reveal">
            <div className={`hob-result ${picked === q.answer ? 'right' : 'wrong'}`}>
              {picked === q.answer ? '✓ CORRECT' : `✗ WRONG — 答案是 ${q.answer === 'human' ? 'HUMAN' : 'BOT'}`}
            </div>
            <div className="hob-explain">{q.explain}</div>
            <button className="btn primary" onClick={next}>
              {index + 1 >= ROUND_SIZE ? '▸ 查看报告' : '▸ 下一题'}
            </button>
          </div>
        )}
      </div>
    </GameShell>
  )
}
