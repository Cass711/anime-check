import { useEffect, useRef, useState } from 'react'
import { fetchMessages, postMessage, likeMessage, replyMessage, subscribe } from '../api.js'

function timeAgo(ts) {
  const diff = Math.floor((Date.now() - ts) / 1000)
  if (diff < 60) return '刚刚'
  if (diff < 3600) return `${Math.floor(diff / 60)} 分钟前`
  if (diff < 86400) return `${Math.floor(diff / 3600)} 小时前`
  const d = new Date(ts)
  return `${d.getMonth() + 1}月${d.getDate()}日`
}

// 像素爱心图标（8×7 网格）
function PxHeart({ filled }) {
  const color = filled ? '#e74c3c' : '#c9cede'
  const cells = [
    [1, 0], [2, 0], [5, 0], [6, 0],
    [0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1],
    [0, 2], [1, 2], [2, 2], [3, 2], [4, 2], [5, 2], [6, 2], [7, 2],
    [1, 3], [2, 3], [3, 3], [4, 3], [5, 3], [6, 3],
    [2, 4], [3, 4], [4, 4], [5, 4],
    [3, 5], [4, 5],
  ]
  return (
    <svg width="14" height="12" viewBox="0 0 8 7" style={{ display: 'block', flexShrink: 0 }}>
      {cells.map(([x, y], i) => (
        <rect key={i} x={x} y={y} width="1" height="1" fill={color} />
      ))}
    </svg>
  )
}

// 排序：置顶在前 → 按点赞数降序 → 同赞按时间倒序
function sortMessages(list) {
  return [...list].sort((a, b) => {
    if (a.pinned && !b.pinned) return -1
    if (!a.pinned && b.pinned) return 1
    if (a.pinned && b.pinned) return (b.pinnedAt || 0) - (a.pinnedAt || 0)
    if ((b.likes || 0) !== (a.likes || 0)) return (b.likes || 0) - (a.likes || 0)
    return b.createdAt - a.createdAt
  })
}

function getLiked() {
  try {
    return JSON.parse(localStorage.getItem('likedMessages') || '[]')
  } catch {
    return []
  }
}

// 留言颜色池（自动选色）
const MSG_COLORS = ['#a78bfa', '#ff8fab', '#7de2d1', '#ffd166', '#ff6b81', '#5eead4', '#c084fc', '#fbbf24', '#60a5fa']

function pickColor() {
  return MSG_COLORS[Math.floor(Math.random() * MSG_COLORS.length)]
}

// 设备指纹（用于用户名唯一绑定，类登录制）
function getDeviceId() {
  let id = localStorage.getItem('device_id')
  if (!id) {
    id = 'dev-' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36)
    localStorage.setItem('device_id', id)
  }
  return id
}

export default function MessageBoard() {
  const [messages, setMessages] = useState([])
  const [nickname, setNickname] = useState(() => localStorage.getItem('nickname') || '')
  const [content, setContent] = useState('')
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const [online, setOnline] = useState(true)
  const [liked, setLiked] = useState(getLiked)
  const [replyTarget, setReplyTarget] = useState(null)
  const [replyText, setReplyText] = useState('')
  const listRef = useRef(null)
  const bottomRef = useRef(null)

  // 初始加载 + 订阅实时
  useEffect(() => {
    let es
    let mounted = true
    fetchMessages()
      .then((list) => {
        if (mounted) setMessages(sortMessages(list))
      })
      .catch(() => {
        if (mounted) {
          setOnline(false)
          setError('信号中断。可能是服务器，也可能是宇宙不想回答。')
        }
      })
    es = subscribe(
      (msg) => {
        setMessages((prev) => sortMessages([...prev, msg]))
      },
      () => {},
    )
    es.onerror = () => setOnline(false)
    es.onopen = () => setOnline(true)
    return () => {
      mounted = false
      es.close()
    }
  }, [])

  // 新留言时滚到底部
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages.length])

  async function handleSend(e) {
    e.preventDefault()
    const text = content.trim()
    if (!text) return
    setSending(true)
    setError('')
    try {
      await postMessage(nickname.trim(), text, getDeviceId(), pickColor())
      setContent('')
      localStorage.setItem('nickname', nickname.trim())
    } catch (err) {
      setError(err.message)
    } finally {
      setSending(false)
    }
  }

  async function handleLike(m) {
    if (liked.includes(m.id)) return
    try {
      const updated = await likeMessage(m.id)
      setMessages((prev) =>
        sortMessages(prev.map((x) => (x.id === m.id ? { ...x, likes: updated.likes } : x))),
      )
      const next = [...liked, m.id]
      setLiked(next)
      localStorage.setItem('likedMessages', JSON.stringify(next))
    } catch (err) {
      setError(err.message)
    }
  }

  async function submitReply(m) {
    const text = replyText.trim()
    if (!text) return
    setError('')
    try {
      const reply = await replyMessage(m.id, nickname.trim(), text)
      setMessages((prev) =>
        prev.map((x) => (x.id === m.id ? { ...x, replies: [...(x.replies || []), reply] } : x)),
      )
      setReplyText('')
      localStorage.setItem('nickname', nickname.trim())
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="board">
      <div className="board-header">
        <h2>对大家说的话 💬</h2>
        <span className={`status ${online ? 'ok' : 'off'}`}>
          {online ? '实时连接中' : '连接已断开'}
        </span>
      </div>

      <form className="composer" onSubmit={handleSend}>
        <input
          className="nick-input"
          placeholder="你的昵称（可留空）"
          value={nickname}
          maxLength={20}
          onChange={(e) => setNickname(e.target.value)}
        />
        <textarea
          className="content-input"
          placeholder="说点什么吧……（所有人实时可见）"
          value={content}
          maxLength={500}
          rows={2}
          onChange={(e) => setContent(e.target.value)}
        />
        <div className="composer-foot">
          <span className="char-count">{content.length}/500</span>
          <button className="btn primary" type="submit" disabled={sending || !content.trim()}>
            {sending ? '发送中…' : '发布'}
          </button>
        </div>
        {error && <p className="error">{error}</p>}
      </form>

      <div className="message-list" ref={listRef}>
        {messages.length === 0 && (
          <p className="empty">还没有留言。来做第一个发声的人，或者继续潜水。</p>
        )}
        {messages.map((m) => (
          <div className={`message ${m.pinned ? 'pinned' : ''}`} key={m.id}>
            {m.pinned && <div className="pin-badge">📌 置顶</div>}
            <div className="message-head">
              <span className="message-nick" style={m.color ? { color: m.color } : undefined}>
                {m.nickname}
              </span>
              <span className="message-time">{timeAgo(m.createdAt)}</span>
            </div>
            <p className="message-content">{m.content}</p>
            <div className="message-foot">
              <button
                className={`like-btn ${liked.includes(m.id) ? 'liked' : ''}`}
                onClick={() => handleLike(m)}
                disabled={liked.includes(m.id)}
              >
                <PxHeart filled={liked.includes(m.id)} />
                <span>{m.likes || 0}</span>
              </button>
              <button
                className={`reply-btn ${replyTarget === m.id ? 'active' : ''}`}
                onClick={() => setReplyTarget(replyTarget === m.id ? null : m.id)}
              >
                回复{(m.replies || []).length > 0 ? ` ${m.replies.length}` : ''}
              </button>
            </div>

            {replyTarget === m.id && (
              <div className="replies">
                {(m.replies || []).length > 0 && (
                  <div className="reply-list">
                    {m.replies.map((r) => (
                      <div className="reply-item" key={r.id}>
                        <span className="reply-nick">{r.nickname}</span>
                        <span className="reply-text">{r.content}</span>
                        <span className="reply-time">{timeAgo(r.createdAt)}</span>
                      </div>
                    ))}
                  </div>
                )}
                <div className="reply-composer">
                  <input
                    className="input"
                    placeholder={`回复 ${m.nickname}……`}
                    value={replyText}
                    maxLength={500}
                    onChange={(e) => setReplyText(e.target.value)}
                  />
                  <button className="btn ghost" onClick={() => submitReply(m)} disabled={!replyText.trim()}>
                    回复
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
    </div>
  )
}
