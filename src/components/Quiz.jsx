import { useEffect, useState } from 'react'
import { quizzes, computeResult, pick } from '../quizData.js'
import { computeErrorReport } from '../errorData.js'
import { computeMovieReport } from '../movieData.js'
import { fetchQuizStats, postQuizResult, subscribe } from '../api.js'
import ReportResult from './ReportResult.jsx'
import LoveResult from './LoveResult.jsx'
import ErrorResult from './ErrorResult.jsx'
import MovieResult from './MovieResult.jsx'
import { COPY } from '../copy.js'

export default function Quiz() {
  const [activeId, setActiveId] = useState(null)
  const [statsMap, setStatsMap] = useState({})

  useEffect(() => {
    let es
    let mounted = true
    quizzes.forEach((q) => {
      fetchQuizStats(q.id)
        .then((s) => mounted && setStatsMap((m) => ({ ...m, [q.id]: s })))
        .catch(() => {})
    })
    es = subscribe(
      () => {},
      (payload) => {
        if (payload && payload.quizId) {
          setStatsMap((m) => ({ ...m, [payload.quizId]: payload.stats }))
        }
      },
    )
    return () => {
      mounted = false
      es.close()
    }
  }, [])

  const active = quizzes.find((q) => q.id === activeId)

  if (!active) return <QuizList statsMap={statsMap} onPick={setActiveId} />
  return (
    <QuizRunner
      key={active.id}
      quiz={active}
      stats={statsMap[active.id] || { total: 0, counts: {} }}
      onBack={() => setActiveId(null)}
    />
  )
}

const FILE_META = {
  animal: { file: 'INTERNET_CREATURE.dll', color: '#ff8fab', icon: '▤' },
  moe: { file: 'ANIME_ATTRIBUTE.exe', color: '#a78bfa', icon: '◉' },
  love: { file: 'LOVE_SIM.exe', color: '#7de2d1', icon: '♥' },
  error: { file: 'ERROR_404.exe', color: '#ffd166', icon: '⚠' },
  movie: { file: 'LIFE_MOVIE.mp4', color: '#ff6b81', icon: '▣' },
}

function QuizList({ statsMap, onPick }) {
  return (
    <div className="quiz">
      <div className="window-title">▦ C:\HUMAN_DATABASE\PROGRAMS\</div>
      <div className="wave-intro">
        <div className="wave-pitch">{COPY.quizlab.pitch}</div>
        <div className="wave-guide">{COPY.quizlab.intro}</div>
      </div>
      <div className="quiz-list">
        {quizzes.map((q) => {
          const s = statsMap[q.id] || { total: 0 }
          const meta = FILE_META[q.id] || { file: q.id.toUpperCase() + '.exe', color: '#a78bfa', icon: '▤' }
          return (
            <button
              key={q.id}
              className="file-card"
              style={{ '--fc': meta.color }}
              onClick={() => onPick(q.id)}
            >
              <span className="file-icon" style={{ color: meta.color }}>
                {meta.icon}
              </span>
              <span className="file-body">
                <span className="file-name" style={{ color: meta.color }}>
                  {meta.file}
                </span>
                <span className="file-title">{q.title}</span>
                <span className="file-desc">{q.description}</span>
                <span className="file-meta">
                  {q.questions.length} Q · {s.total} RUNS
                </span>
              </span>
              <span className="file-run">▶ RUN</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

function QuizRunner({ quiz, stats, onBack }) {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState([])
  const [transitionEgg, setTransitionEgg] = useState(null)

  const total = quiz.questions.length
  const current = quiz.questions[step - 1]
  const finalResult = step === total + 1 && answers.length === total ? computeResult(quiz, answers) : null

  function choose(option) {
    const next = [...answers]
    next[step - 1] = option
    setAnswers(next)
    if (step === total) {
      let statKey
      if (quiz.error) statKey = computeErrorReport(quiz, next).mainKey
      else if (quiz.movie) statKey = computeMovieReport(quiz, next).mainKey
      else statKey = computeResult(quiz, next).key
      postQuizResult(quiz.id, statKey).catch(() => {})
      setStep(step + 1)
      return
    }
    if (quiz.easterEggs && Math.random() < 0.15) {
      setTransitionEgg(pick(quiz.easterEggs))
      setTimeout(() => {
        setTransitionEgg(null)
        setStep(step + 1)
      }, 900)
    } else {
      setStep(step + 1)
    }
  }

  function restart() {
    setAnswers([])
    setTransitionEgg(null)
    setStep(0)
  }

  if (finalResult) {
    if (quiz.love) {
      return <LoveResult quiz={quiz} answers={answers} stats={stats} onRestart={restart} onBack={onBack} />
    }
    if (quiz.error) {
      return <ErrorResult quiz={quiz} answers={answers} stats={stats} onRestart={restart} onBack={onBack} />
    }
    if (quiz.movie) {
      return <MovieResult quiz={quiz} answers={answers} stats={stats} onRestart={restart} onBack={onBack} />
    }
    if (quiz.report) {
      return (
        <ReportResult
          quiz={quiz}
          result={finalResult.result}
          subResult={finalResult.subResult}
          scores={finalResult.scores}
          total={total}
          stats={stats}
          onRestart={restart}
          onBack={onBack}
        />
      )
    }
    return (
      <SimpleResult
        quiz={quiz}
        finalResult={finalResult}
        total={total}
        stats={stats}
        onRestart={restart}
        onBack={onBack}
      />
    )
  }

  if (step === 0) {
    if (quiz.love && quiz.intro) {
      return <LoveIntro quiz={quiz} stats={stats} onStart={() => setStep(1)} onBack={onBack} />
    }
    if (quiz.error && quiz.intro) {
      return <ErrorIntro quiz={quiz} stats={stats} onStart={() => setStep(1)} onBack={onBack} />
    }
    if (quiz.movie && quiz.intro) {
      return <MovieIntro quiz={quiz} stats={stats} onStart={() => setStep(1)} onBack={onBack} />
    }
    if (quiz.report && quiz.intro) {
      return <ReportIntro quiz={quiz} stats={stats} onStart={() => setStep(1)} onBack={onBack} />
    }
    return <SimpleIntro quiz={quiz} stats={stats} onStart={() => setStep(1)} />
  }

  return (
    <div className="quiz">
      <button className="back-link" onClick={onBack}>
        ← 返回列表
      </button>
      {step > 1 && (
        <button className="back-link" onClick={() => setStep(step - 1)}>
          ← 上一题
        </button>
      )}
      <div className="progress">
        <div className="progress-text">
          第 {step} / {total} 题
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${(step / total) * 100}%` }} />
        </div>
      </div>
      <div className="question-card">
        <h2 className="question-text">{current.text}</h2>
        <div className="options">
          {current.options.map((opt, i) => (
            <button key={i} className="option" onClick={() => choose(opt)}>
              <span className="option-key">{String.fromCharCode(65 + i)}</span>
              <span className="option-text">{opt.text}</span>
            </button>
          ))}
        </div>
      </div>

      {transitionEgg && (
        <div className="egg-overlay">
          <div className="egg-box">
            <div className="egg-spinner" />
            <p>{transitionEgg}</p>
          </div>
        </div>
      )}
    </div>
  )
}

function MovieIntro({ quiz, stats, onStart, onBack }) {
  const intro = quiz.intro
  return (
    <div className="quiz">
      <button className="back-link" onClick={onBack}>
        ← 返回列表
      </button>
      <div className="movie-intro">
        <div className="movie-intro-org">
          <span>{intro.org[0]}</span>
          <span>{intro.org[1]}</span>
        </div>
        <h1 className="movie-intro-title">{intro.title}</h1>
        <p className="movie-intro-subtitle">{intro.subtitle}</p>
        <div className="movie-intro-body">
          {intro.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <button className="movie-btn primary big" onClick={onStart}>
          {intro.button}
        </button>
        <p className="movie-intro-note">{intro.buttonNote}</p>
      </div>
      <div className="movie-facts">
        {intro.facts.map((f, i) => (
          <span key={i} className="movie-fact">
            ▸ {f}
          </span>
        ))}
        <span className="movie-fact">▸ 已放映 {stats.total} 场</span>
      </div>
    </div>
  )
}

function ErrorIntro({ quiz, stats, onStart, onBack }) {
  const intro = quiz.intro
  const [booting, setBooting] = useState(true)
  useEffect(() => {
    const t = setTimeout(() => setBooting(false), 2000)
    return () => clearTimeout(t)
  }, [])

  if (booting) {
    return (
      <div className="err-boot">
        {intro.org.map((l, i) => (
          <div key={i} className="err-boot-line" style={{ animationDelay: `${i * 0.5}s` }}>
            {l}
          </div>
        ))}
        {intro.boot.map((l, i) => (
          <div key={i} className="err-boot-line warn" style={{ animationDelay: `${1 + i * 0.5}s` }}>
            {l}
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="quiz">
      <button className="back-link" onClick={onBack}>
        ← 返回列表
      </button>
      <div className="err-intro">
        <div className="err-intro-title">{intro.title}</div>
        <div className="err-intro-subtitle">{intro.subtitle}</div>
        <p className="err-intro-tagline">{intro.tagline}</p>
        <div className="err-intro-body">
          {intro.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <button className="err-btn primary big" onClick={onStart}>
          {intro.buttons[0]}
        </button>
        <p className="err-intro-disclaimer">{intro.disclaimer}</p>
      </div>
    </div>
  )
}

function LoveIntro({ quiz, stats, onStart, onBack }) {
  const intro = quiz.intro
  return (
    <div className="quiz">
      <button className="back-link" onClick={onBack}>
        ← 返回列表
      </button>
      <div className="love-intro">
        <div className="love-intro-org">
          <span>{intro.org[0]}</span>
          <span>{intro.org[1]}</span>
        </div>
        <h1 className="love-intro-title">{intro.title}</h1>
        <p className="love-intro-subtitle">{intro.subtitle}</p>
        <div className="love-intro-body">
          {intro.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <button className="love-btn primary big" onClick={onStart}>
          {intro.button}
        </button>
        <p className="love-intro-note">{intro.buttonNote}</p>
      </div>
      <div className="love-facts">
        {intro.facts.map((f, i) => (
          <span key={i} className="love-fact">
            ▸ {f}
          </span>
        ))}
        <span className="love-fact">▸ 已分配 {stats.total} 名角色</span>
      </div>
    </div>
  )
}

function ReportIntro({ quiz, stats, onStart, onBack }) {
  const intro = quiz.intro
  return (
    <div className="quiz">
      <button className="back-link" onClick={onBack}>
        ← 返回列表
      </button>
      <div className="intro-card">
        <div className="intro-org">
          <span>{intro.org[0]}</span>
          <span>{intro.org[1]}</span>
        </div>
        <h1 className="intro-title">{intro.title}</h1>
        <p className="intro-subtitle">{intro.subtitle}</p>
        <div className="intro-body">
          {intro.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <button className="btn primary big" onClick={onStart}>
          {intro.button}
        </button>
        <p className="intro-button-note">{intro.buttonNote}</p>
      </div>
      <div className="intro-facts">
        {intro.facts.map((f, i) => (
          <span key={i} className="fact-item">
            ■ {f}
          </span>
        ))}
        <span className="fact-item">■ 本所已累计鉴定 {stats.total} 例样本</span>
      </div>
    </div>
  )
}

function SimpleIntro({ quiz, stats, onStart }) {
  return (
    <div className="quiz">
      <div className="start-card">
        <div className="start-emoji">{quiz.emoji}</div>
        <h2>{quiz.title}</h2>
        <p className="start-desc">{quiz.description}</p>
        <p className="start-note">共 {quiz.questions.length} 题 · 不登录 · 结果实时统计</p>
        <button className="btn primary big" onClick={onStart}>
          开始测试
        </button>
      </div>
      <div className="stats-box inline">
        <strong>已有 {stats.total} 人测过</strong>
        {stats.total > 0 && <span>看看大家的结果分布 👇</span>}
      </div>
      <StatsBars quiz={quiz} stats={stats} />
    </div>
  )
}

function SimpleResult({ quiz, finalResult, total, stats, onRestart, onBack }) {
  const { result, scores } = finalResult
  const pct = stats.total > 0 ? Math.round(((stats.counts[finalResult.key] || 0) / stats.total) * 100) : 0
  return (
    <div className="quiz">
      <div className="result-card" style={{ borderColor: result.color }}>
        <div className="result-emoji" style={{ background: result.color + '22' }}>
          {result.emoji}
        </div>
        <h2 className="result-title" style={{ color: result.color }}>
          你是「{result.title}」
        </h2>
        <p className="result-desc">{result.desc}</p>
        <div className="score-bars">
          {Object.entries(scores).map(([key, val]) => {
            const r = quiz.results[key]
            return (
              <div className="score-row" key={key}>
                <span className="score-label">
                  {r.emoji} {r.title}
                </span>
                <div className="score-track">
                  <div className="score-fill" style={{ width: `${Math.min(100, (val / total) * 100)}%`, background: r.color }} />
                </div>
                <span className="score-val">{val}</span>
              </div>
            )
          })}
        </div>
        <div className="stats-box">
          <strong>已有 {stats.total} 人测过</strong>
          <span>
            其中「{result.emoji} {result.title}」占比 {pct}%
          </span>
        </div>
        <div className="result-actions">
          <button className="btn primary" onClick={onRestart}>
            再测一次
          </button>
          <button className="btn ghost" onClick={onBack}>
            换个测试
          </button>
        </div>
      </div>
    </div>
  )
}

function StatsBars({ quiz, stats }) {
  const total = stats.total || 0
  if (total === 0) return <p className="empty">还没有人测过，你来做第一个吧 🎯</p>
  return (
    <div className="stats-list">
      {Object.entries(quiz.results).map(([key, r]) => {
        const count = stats.counts[key] || 0
        const pct = Math.round((count / total) * 100)
        return (
          <div className="stat-row" key={key}>
            <span className="stat-label">
              {r.emoji} {r.title}
            </span>
            <div className="stat-track">
              <div className="stat-fill" style={{ width: `${pct}%`, background: r.color }} />
            </div>
            <span className="stat-val">
              {count} 人 · {pct}%
            </span>
          </div>
        )
      })}
    </div>
  )
}
