import { useState } from 'react'
import { postWhisper, searchWhispers, unlockWhisper } from '../api.js'
import { timeAgo } from '../utils.js'

export default function Whisper() {
  const [mode, setMode] = useState('write')
  const [nickname, setNickname] = useState(() => localStorage.getItem('nickname') || '')

  // 写
  const [to, setTo] = useState('')
  const [content, setContent] = useState('')
  const [usePasscode, setUsePasscode] = useState(false)
  const [passcode, setPasscode] = useState('')
  const [writeMsg, setWriteMsg] = useState('')
  const [sending, setSending] = useState(false)

  // 读
  const [searchTo, setSearchTo] = useState('')
  const [results, setResults] = useState(null)
  const [loading, setLoading] = useState(false)
  const [unlocked, setUnlocked] = useState({})
  const [pwdInputs, setPwdInputs] = useState({})

  function saveNick() {
    localStorage.setItem('nickname', nickname.trim())
  }

  async function submit(e) {
    e.preventDefault()
    if (!to.trim() || !content.trim()) return
    setSending(true)
    setWriteMsg('')
    try {
      await postWhisper(to.trim(), content.trim(), nickname.trim(), usePasscode ? passcode : '')
      setWriteMsg(
        usePasscode
          ? `写给「${to.trim()}」的悄悄话已加密发出，记得把 4 位密码告诉对方 🔒`
          : `写给「${to.trim()}」的悄悄话已发出，TA 搜自己的名字就能看到 💌`,
      )
      setTo('')
      setContent('')
      setUsePasscode(false)
      setPasscode('')
      saveNick()
    } catch (err) {
      setWriteMsg(err.message)
    } finally {
      setSending(false)
    }
  }

  async function search(e) {
    e.preventDefault()
    if (!searchTo.trim()) return
    setLoading(true)
    setResults(null)
    setUnlocked({})
    try {
      const list = await searchWhispers(searchTo.trim())
      setResults(list)
    } catch {
      setResults([])
    } finally {
      setLoading(false)
    }
  }

  async function unlock(id) {
    try {
      const r = await unlockWhisper(id, pwdInputs[id] || '')
      setUnlocked((m) => ({ ...m, [id]: r.content }))
    } catch (err) {
      alert(err.message)
    }
  }

  return (
    <div className="whisper">
      <div className="seg">
        <button className={`seg-btn ${mode === 'write' ? 'active' : ''}`} onClick={() => setMode('write')}>
          写悄悄话
        </button>
        <button className={`seg-btn ${mode === 'read' ? 'active' : ''}`} onClick={() => setMode('read')}>
          看悄悄话
        </button>
      </div>

      {mode === 'write' ? (
        <form className="card form" onSubmit={submit}>
          <h2>想对 xxx 说的话 💌</h2>
          <label className="field-label">对方的名字（必填，TA 靠这个名字搜索）</label>
          <input className="input" placeholder="比如：小明" value={to} maxLength={30} onChange={(e) => setTo(e.target.value)} />
          <label className="field-label">你的昵称（可留空）</label>
          <input className="input" placeholder="你的昵称" value={nickname} maxLength={20} onChange={(e) => setNickname(e.target.value)} />
          <label className="field-label">想说的话</label>
          <textarea className="input textarea" rows={4} placeholder="写在这里……" value={content} maxLength={1000} onChange={(e) => setContent(e.target.value)} />
          <label className="check">
            <input type="checkbox" checked={usePasscode} onChange={(e) => setUsePasscode(e.target.checked)} />
            <span>加密（对方需要 4 位数字密码才能看）</span>
          </label>
          {usePasscode && (
            <input className="input" placeholder="设置 4 位数字密码" value={passcode} maxLength={4} inputMode="numeric" onChange={(e) => setPasscode(e.target.value.replace(/\D/g, ''))} />
          )}
          <button className="btn primary" type="submit" disabled={sending || !to.trim() || !content.trim()}>
            {sending ? '发送中…' : '发出悄悄话'}
          </button>
          {writeMsg && <p className="note">{writeMsg}</p>}
        </form>
      ) : (
        <div className="card">
          <h2>搜名字看悄悄话 🔍</h2>
          <form className="search-row" onSubmit={search}>
            <input className="input" placeholder="输入对方的名字" value={searchTo} onChange={(e) => setSearchTo(e.target.value)} />
            <button className="btn primary" type="submit" disabled={loading}>
              {loading ? '搜索中…' : '搜索'}
            </button>
          </form>
          {results !== null && (
            <div className="whisper-list">
              {results.length === 0 && <p className="empty">搜不到写给「{searchTo}」的悄悄话。也许还没发出，也许已经过期。</p>}
              {results.map((w) => (
                <div className="whisper-item" key={w.id}>
                  <div className="whisper-head">
                    <span className="whisper-from">来自：{w.nickname}</span>
                    <span className="whisper-time">{timeAgo(w.createdAt)}</span>
                  </div>
                  {w.encrypted ? (
                    unlocked[w.id] ? (
                      <p className="whisper-content">{unlocked[w.id]}</p>
                    ) : (
                      <div className="lock-row">
                        <span className="lock-hint">🔒 这是一条加密悄悄话</span>
                        <div className="lock-inputs">
                          <input
                            className="input small"
                            placeholder="4 位密码"
                            maxLength={4}
                            inputMode="numeric"
                            value={pwdInputs[w.id] || ''}
                            onChange={(e) => setPwdInputs((m) => ({ ...m, [w.id]: e.target.value.replace(/\D/g, '') }))}
                          />
                          <button className="btn ghost" onClick={() => unlock(w.id)}>
                            解锁
                          </button>
                        </div>
                      </div>
                    )
                  ) : (
                    <p className="whisper-content">{w.content}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
