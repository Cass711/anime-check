import { useEffect, useState } from 'react'
import { postBottle, fetchBottleCount, pickBottle, replyBottle, returnBottle, keepBottle } from '../api.js'
import { timeAgo } from '../utils.js'

export default function Bottle() {
  const [count, setCount] = useState(0)
  const [nickname, setNickname] = useState(() => localStorage.getItem('nickname') || '')
  const [throwContent, setThrowContent] = useState('')
  const [throwing, setThrowing] = useState(false)
  const [throwMsg, setThrowMsg] = useState('')

  const [picked, setPicked] = useState(null)
  const [replyText, setReplyText] = useState('')
  const [error, setError] = useState('')

  function saveNick() {
    localStorage.setItem('nickname', nickname.trim())
  }

  async function refreshCount() {
    try {
      const r = await fetchBottleCount()
      setCount(r.floating)
    } catch {
      /* ignore */
    }
  }
  useEffect(() => {
    refreshCount()
  }, [])

  async function throwBottle(e) {
    e.preventDefault()
    if (!throwContent.trim()) return
    setThrowing(true)
    setThrowMsg('')
    try {
      await postBottle(throwContent.trim(), nickname.trim())
      setThrowContent('')
      setThrowMsg('瓶子已扔进海里 🌊')
      saveNick()
      refreshCount()
    } catch (err) {
      setThrowMsg(err.message)
    } finally {
      setThrowing(false)
    }
  }

  async function pick() {
    setError('')
    try {
      const r = await pickBottle()
      if (r.none) {
        setError('海里没有漂流瓶。也许你该成为第一个扔瓶子的人。')
        return
      }
      setPicked(r)
      setReplyText('')
      refreshCount()
    } catch (err) {
      setError(err.message)
    }
  }

  async function reply() {
    if (!replyText.trim()) return
    try {
      const r = await replyBottle(picked.id, replyText.trim(), nickname.trim())
      setPicked(r)
      setReplyText('')
      saveNick()
    } catch (err) {
      setError(err.message)
    }
  }

  async function ret() {
    await returnBottle(picked.id)
    setPicked(null)
    refreshCount()
  }

  async function keep() {
    await keepBottle(picked.id)
    setPicked(null)
    refreshCount()
  }

  return (
    <div className="bottle">
      <div className="card bottle-top">
        <span className="bottle-sea">
          🌊 海里现在有 <strong>{count}</strong> 个漂流瓶
        </span>
        <button className="btn primary" onClick={pick}>
          捞一个瓶子
        </button>
      </div>
      {error && <p className="note">{error}</p>}

      {picked && (
        <div className="card bottle-picked">
          <div className="whisper-head">
            <span className="whisper-from">来自：{picked.nickname}</span>
            <span className="whisper-time">{timeAgo(picked.createdAt)}</span>
          </div>
          <p className="bottle-content">{picked.content}</p>

          {picked.replies.length > 0 && (
            <div className="bottle-replies">
              {picked.replies.map((r) => (
                <div className="bottle-reply" key={r.id}>
                  <span className="whisper-from">{r.nickname}：</span>
                  <span>{r.content}</span>
                </div>
              ))}
            </div>
          )}

          <div className="bottle-actions">
            <div className="reply-row">
              <input
                className="input"
                placeholder="回复这个瓶子（回复后还能扔回海里）"
                value={replyText}
                maxLength={500}
                onChange={(e) => setReplyText(e.target.value)}
              />
              <button className="btn ghost" onClick={reply} disabled={!replyText.trim()}>
                回复
              </button>
            </div>
            <div className="btn-row">
              <button className="btn primary" onClick={ret}>
                扔回海里
              </button>
              <button className="btn ghost" onClick={keep}>
                收下（不再漂流）
              </button>
            </div>
          </div>
        </div>
      )}

      <form className="card form" onSubmit={throwBottle}>
        <h2>扔一个漂流瓶 🍾</h2>
        <label className="field-label">你的昵称（可留空）</label>
        <input className="input" placeholder="你的昵称" value={nickname} maxLength={20} onChange={(e) => setNickname(e.target.value)} />
        <label className="field-label">想说的话</label>
        <textarea className="input textarea" rows={4} placeholder="写进瓶子，让它在海里漂流……" value={throwContent} maxLength={1000} onChange={(e) => setThrowContent(e.target.value)} />
        <button className="btn primary" type="submit" disabled={throwing || !throwContent.trim()}>
          {throwing ? '扔出中…' : '扔进海里'}
        </button>
        {throwMsg && <p className="note">{throwMsg}</p>}
      </form>
    </div>
  )
}
