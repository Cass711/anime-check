import { useEffect, useRef, useState } from 'react'
import {
  createPoem, joinPoem, randomJoinPoem, writeLine, writeWhole, fetchPoem,
  genPoemCode, submitAsyncPoem, fetchDonePoems,
} from '../api.js'

export default function Poem() {
  // live 流程
  const [stage, setStage] = useState('menu')
  const [poemId, setPoemId] = useState(() => localStorage.getItem('poemId') || null)
  const [playerId, setPlayerId] = useState(() => localStorage.getItem('playerId') || null)
  const [view, setView] = useState(null)
  const [line, setLine] = useState('')
  const [whole, setWhole] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  // 表单
  const [nickname, setNickname] = useState(() => localStorage.getItem('nickname') || '')
  const [theme, setTheme] = useState('')
  const [matchType, setMatchType] = useState('live')
  const [mode, setMode] = useState('line')
  const [totalLines, setTotalLines] = useState(4)
  const [matchCode, setMatchCode] = useState('')
  const [joinCode, setJoinCode] = useState('')

  // async
  const [asyncContent, setAsyncContent] = useState('')
  const [asyncResult, setAsyncResult] = useState(null)

  // 成品
  const [doneList, setDoneList] = useState([])

  const timerRef = useRef(null)

  async function loadDone() {
    try {
      setDoneList(await fetchDonePoems())
    } catch {
      /* ignore */
    }
  }
  useEffect(() => {
    loadDone()
  }, [])

  useEffect(() => {
    if (poemId && playerId) {
      setStage('playing')
      const load = async () => {
        try {
          setView(await fetchPoem(poemId, playerId))
        } catch {
          /* ignore */
        }
      }
      load()
      timerRef.current = setInterval(load, 2000)
      return () => clearInterval(timerRef.current)
    }
  }, [poemId, playerId])

  function saveNick() {
    localStorage.setItem('nickname', nickname.trim())
  }

  function startSession(pid, plid) {
    setPoemId(pid)
    setPlayerId(plid)
    localStorage.setItem('poemId', pid)
    localStorage.setItem('playerId', plid)
    saveNick()
    setStage('playing')
  }

  async function randomStart() {
    setBusy(true)
    setError('')
    try {
      const r = await randomJoinPoem(nickname.trim(), theme.trim(), mode, totalLines)
      startSession(r.poemId, r.playerId)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  async function codeStart() {
    setBusy(true)
    setError('')
    try {
      const r = await createPoem(nickname.trim(), theme.trim(), mode, totalLines, matchCode.trim())
      startSession(r.poemId, r.playerId)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  async function codeJoin() {
    setBusy(true)
    setError('')
    try {
      const r = await joinPoem(nickname.trim(), joinCode.trim())
      startSession(r.poemId, r.playerId)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  async function submitLine(e) {
    e.preventDefault()
    if (!line.trim()) return
    setBusy(true)
    try {
      const v = await writeLine(poemId, playerId, line.trim())
      setView(v)
      setLine('')
      if (v.status === 'done') loadDone()
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  async function submitWhole(e) {
    e.preventDefault()
    if (!whole.trim()) return
    setBusy(true)
    try {
      const v = await writeWhole(poemId, playerId, whole.trim())
      setView(v)
      setWhole('')
      if (v.status === 'done') loadDone()
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  async function genCode() {
    setError('')
    try {
      const r = await genPoemCode()
      setMatchCode(r.code)
    } catch (err) {
      setError(err.message)
    }
  }

  async function submitAsync() {
    if (!asyncContent.trim()) return
    setBusy(true)
    setError('')
    try {
      const r = await submitAsyncPoem(nickname.trim(), theme.trim(), mode, asyncContent.trim(), matchCode.trim())
      setAsyncResult(r)
      setAsyncContent('')
      saveNick()
      loadDone()
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  function leave() {
    clearInterval(timerRef.current)
    localStorage.removeItem('poemId')
    localStorage.removeItem('playerId')
    setPoemId(null)
    setPlayerId(null)
    setView(null)
    setLine('')
    setWhole('')
    setError('')
    setStage('menu')
  }

  // ===== 菜单页 =====
  if (stage === 'menu') {
    return (
      <div className="poem">
        <div className="card form">
          <h2>双盲诗创作 📜</h2>
          <p className="hint">两人合作写诗，互相看不到对方写了什么，写完才揭晓。</p>
          <label className="field-label">你的昵称</label>
          <input className="input" placeholder="你的昵称" value={nickname} maxLength={20} onChange={(e) => setNickname(e.target.value)} />
          <label className="field-label">主题（可选）</label>
          <input className="input" placeholder="比如：夏天、星空、告别……" value={theme} maxLength={100} onChange={(e) => setTheme(e.target.value)} />

          <label className="field-label">匹配方式</label>
          <div className="mode-list">
            <button type="button" className={`mode-btn ${matchType === 'live' ? 'active' : ''}`} onClick={() => setMatchType('live')}>
              在线等匹配
              <span>实时等一位对手</span>
            </button>
            <button type="button" className={`mode-btn ${matchType === 'async' ? 'active' : ''}`} onClick={() => setMatchType('async')}>
              写完入库
              <span>系统随机抽诗配对</span>
            </button>
          </div>

          <label className="field-label">创作方式</label>
          <div className="mode-list">
            <button type="button" className={`mode-btn ${mode === 'line' ? 'active' : ''}`} onClick={() => setMode('line')}>
              一句一句
              <span>两人各写一句</span>
            </button>
            <button type="button" className={`mode-btn ${mode === 'whole' ? 'active' : ''}`} onClick={() => setMode('whole')}>
              一首一首
              <span>各自写一整首</span>
            </button>
          </div>

          {matchType === 'live' ? (
            <>
              {mode === 'line' && (
                <>
                  <label className="field-label">总行数</label>
                  <select className="input" value={totalLines} onChange={(e) => setTotalLines(Number(e.target.value))}>
                    {[2, 4, 6, 8, 10].map((n) => (
                      <option key={n} value={n}>
                        {n} 行
                      </option>
                    ))}
                  </select>
                </>
              )}
              <button className="btn primary" onClick={randomStart} disabled={busy}>
                随机匹配一位诗人
              </button>
              <div className="divider">或</div>
              <label className="field-label">匹配码开局（对方输入同一匹配码加入）</label>
              <div className="search-row">
                <input className="input" placeholder="匹配码" value={matchCode} onChange={(e) => setMatchCode(e.target.value.toUpperCase())} />
                <button className="btn ghost" onClick={genCode}>生成</button>
                <button className="btn ghost" onClick={codeStart} disabled={busy || !matchCode.trim()}>开局</button>
              </div>
            </>
          ) : (
            <>
              <label className="field-label">{mode === 'line' ? '写下你的一句' : '写下你的一整首（可多行）'}</label>
              <textarea
                className="input textarea"
                rows={mode === 'line' ? 2 : 5}
                placeholder={mode === 'line' ? '写一句入库，等待系统配对……' : '写一整首入库，等待系统配对……'}
                value={asyncContent}
                maxLength={2000}
                onChange={(e) => setAsyncContent(e.target.value)}
              />
              <label className="field-label">匹配码（可选，和朋友配对用）</label>
              <div className="search-row">
                <input className="input" placeholder="匹配码" value={matchCode} onChange={(e) => setMatchCode(e.target.value.toUpperCase())} />
                <button className="btn ghost" onClick={genCode}>生成</button>
              </div>
              <button className="btn primary" onClick={submitAsync} disabled={busy || !asyncContent.trim()}>
                写完入库
              </button>
            </>
          )}
        </div>

        {matchType === 'live' && (
          <div className="card form">
            <h3>加入朋友的诗局</h3>
            <label className="field-label">输入匹配码加入</label>
            <div className="search-row">
              <input className="input" placeholder="匹配码" value={joinCode} onChange={(e) => setJoinCode(e.target.value.toUpperCase())} />
              <button className="btn primary" onClick={codeJoin} disabled={busy || !joinCode.trim()}>
                加入
              </button>
            </div>
          </div>
        )}

        {error && <p className="note">{error}</p>}

        {asyncResult && (
          <div className="card center">
            {asyncResult.matched ? (
              <>
                <div className="start-emoji">📜</div>
                <h3>配对成功！</h3>
                <AsyncResultView result={asyncResult} />
              </>
            ) : (
              <p className="note">你的诗已入库，等一位陌生人的诗来配对，稍后到「成品」区看看～</p>
            )}
          </div>
        )}

        <div className="card">
          <div className="board-header">
            <h2>成品诗 📜</h2>
            <button className="btn ghost" onClick={loadDone}>刷新</button>
          </div>
          {doneList.length === 0 ? (
            <p className="empty">还没有完成的双盲诗</p>
          ) : (
            <div className="poem-lines">
              {doneList.map((p) => (
                <div className="poem-line" key={p.id}>
                  <div className="poem-line-meta">
                    《{p.theme}》 · {p.mode === 'whole' ? '一首一首' : '一句一句'}
                  </div>
                  {p.mode === 'whole' ? (
                    <div className="poem-works">
                      {p.works.map((w, i) => (
                        <div className="poem-work" key={i}>
                          <div className="poem-work-author">作者 {i + 1}：{w.author}</div>
                          <div className="poem-work-text">{w.text}</div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    p.lines.map((l, i) => (
                      <div key={i}>
                        <div className="poem-line-text">{l.text}</div>
                        <div className="poem-line-author">—— {l.author}</div>
                      </div>
                    ))
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    )
  }

  // ===== live 流程 =====
  if (!view) {
    return (
      <div className="poem">
        <div className="card">
          <p className="empty">加载中…</p>
          <button className="back-link" onClick={leave}>退出</button>
        </div>
      </div>
    )
  }

  if (view.status === 'waiting') {
    return (
      <div className="poem">
        <div className="card center">
          <div className="start-emoji">⏳</div>
          <h2>等待另一位诗人加入…</h2>
          <p className="hint">
            主题：{view.theme} · {view.mode === 'whole' ? '一首一首' : `${view.totalLines} 行`}
          </p>
          <p className="hint">等待随机匹配的玩家加入，稍等片刻～</p>
          <button className="btn ghost" onClick={leave}>取消</button>
        </div>
      </div>
    )
  }

  if (view.status === 'writing') {
    const isLine = view.mode === 'line'
    const progressPct = isLine ? (view.linesWritten / view.totalLines) * 100 : (view.worksSubmitted / 2) * 100
    return (
      <div className="poem">
        <div className="card">
          <h2>《{view.theme}》</h2>
          <p className="hint">
            {isLine ? '一句一句' : '一首一首'} · 双盲创作中，你写的时候对方看不到，对方写的时候你也看不到 👀
          </p>
          <div className="progress">
            <div className="progress-text">
              {isLine ? `进度：${view.linesWritten} / ${view.totalLines} 行` : `已提交：${view.worksSubmitted} / 2 首`}
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progressPct}%` }} />
            </div>
          </div>
          <div className="poem-players">
            {view.players.map((p, i) => (
              <span key={i} className={`player-tag ${i === view.myIndex ? 'me' : ''}`}>
                {p}
                {i === view.myIndex ? '（我）' : ''}
              </span>
            ))}
          </div>

          {view.myTurn ? (
            isLine ? (
              <form className="form" onSubmit={submitLine}>
                <label className="field-label">轮到你了，写第 {view.linesWritten + 1} 行</label>
                <textarea className="input textarea" rows={2} placeholder="写下这一句诗……" value={line} maxLength={200} onChange={(e) => setLine(e.target.value)} />
                <button className="btn primary" type="submit" disabled={busy || !line.trim()}>写好了</button>
              </form>
            ) : (
              <form className="form" onSubmit={submitWhole}>
                <label className="field-label">轮到你了，写一整首（可多行）</label>
                <textarea className="input textarea" rows={5} placeholder="写下你的整首诗……" value={whole} maxLength={2000} onChange={(e) => setWhole(e.target.value)} />
                <button className="btn primary" type="submit" disabled={busy || !whole.trim()}>提交整首</button>
              </form>
            )
          ) : (
            <p className="waiting">⏳ 等待对方创作中…</p>
          )}
          {error && <p className="note">{error}</p>}
        </div>
        <button className="back-link" onClick={leave}>退出</button>
      </div>
    )
  }

  // live done
  const isLine = view.mode === 'line'
  return (
    <div className="poem">
      <div className="card center">
        <div className="start-emoji">📜</div>
        <h2>《{view.theme}》</h2>
        {isLine ? (
          <div className="poem-lines">
            {view.lines.map((l, i) => (
              <div className="poem-line" key={i}>
                <div className="poem-line-text">{l.text}</div>
                <div className="poem-line-author">—— {l.author}</div>
              </div>
            ))}
          </div>
        ) : (
          <div className="poem-works">
            {view.works.map((w, i) => (
              <div className="poem-work" key={i}>
                <div className="poem-work-author">作者 {i + 1}：{w.author}</div>
                <div className="poem-work-text">{w.text}</div>
              </div>
            ))}
          </div>
        )}
        <div className="btn-row center">
          <button className="btn primary" onClick={leave}>再写一首</button>
        </div>
      </div>
    </div>
  )
}

function AsyncResultView({ result }) {
  const isLine = result.mode === 'line'
  return (
    <div className="card center">
      {isLine ? (
        <div className="poem-lines">
          {result.lines.map((l, i) => (
            <div className="poem-line" key={i}>
              <div className="poem-line-text">{l.text}</div>
              <div className="poem-line-author">—— {l.author}</div>
            </div>
          ))}
        </div>
      ) : (
        <div className="poem-works">
          {result.works.map((w, i) => (
            <div className="poem-work" key={i}>
              <div className="poem-work-author">作者 {i + 1}：{w.author}</div>
              <div className="poem-work-text">{w.text}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
