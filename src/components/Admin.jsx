import { useEffect, useState } from 'react'
import { adminLogin, adminFetchAll, adminFetchCodes, adminGenCode, adminDelete, changeAdminPassword, pinMessage, unpinMessage, adminRedeemList, adminRedeemCreate, adminRedeemBatch, adminRedeemDelete, adminRedeemToggle } from '../api.js'
import { timeAgo } from '../utils.js'

export default function Admin({ onBack }) {
  const [token, setToken] = useState(() => sessionStorage.getItem('adminToken') || '')
  const [password, setPassword] = useState('')
  const [all, setAll] = useState(null)
  const [codes, setCodes] = useState(null)
  const [error, setError] = useState('')
  const [tab, setTab] = useState('messages')

  const [oldPwd, setOldPwd] = useState('')
  const [newPwd, setNewPwd] = useState('')
  const [newPwd2, setNewPwd2] = useState('')
  const [pwdMsg, setPwdMsg] = useState('')

  const [redeem, setRedeem] = useState(null)
  const [rcCode, setRcCode] = useState('')
  const [rcName, setRcName] = useState('')
  const [rcType, setRcType] = useState('coin')
  const [rcValue, setRcValue] = useState('100')
  const [rcMsg, setRcMsg] = useState('')
  const [batchCount, setBatchCount] = useState('5')
  const [batchType, setBatchType] = useState('coin')
  const [batchValue, setBatchValue] = useState('100')

  async function load() {
    try {
      const a = await adminFetchAll(token)
      setAll(a)
      const c = await adminFetchCodes(token)
      setCodes(c)
      const r = await adminRedeemList(token)
      setRedeem(r)
    } catch (err) {
      setError(err.message)
      if (err.message.includes('未登录')) logout()
    }
  }
  useEffect(() => {
    if (token) load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  async function login(e) {
    e.preventDefault()
    setError('')
    try {
      const r = await adminLogin(password)
      sessionStorage.setItem('adminToken', r.token)
      setToken(r.token)
      setPassword('')
    } catch (err) {
      setError(err.message)
    }
  }

  function logout() {
    sessionStorage.removeItem('adminToken')
    setToken('')
    setAll(null)
    setCodes(null)
    setOldPwd('')
    setNewPwd('')
    setNewPwd2('')
  }

  async function del(type, id) {
    if (!window.confirm('确定删除？')) return
    try {
      await adminDelete(type, id, token)
      load()
    } catch (err) {
      setError(err.message)
    }
  }

  async function gen() {
    setError('')
    try {
      await adminGenCode(token)
      load()
    } catch (err) {
      setError(err.message)
    }
  }

  async function togglePin(m) {
    setError('')
    try {
      if (m.pinned) await unpinMessage(m.id, token)
      else await pinMessage(m.id, token)
      load()
    } catch (err) {
      setError(err.message)
    }
  }

  async function changePwd(e) {
    e.preventDefault()
    setPwdMsg('')
    if (newPwd !== newPwd2) {
      setPwdMsg('两次输入的新密码不一致')
      return
    }
    try {
      await changeAdminPassword(oldPwd, newPwd, token)
      setPwdMsg('密码已修改，请用新密码重新登录')
      logout()
    } catch (err) {
      setPwdMsg(err.message)
    }
  }

  async function rcCreate() {
    setRcMsg('')
    try {
      await adminRedeemCreate({ code: rcCode, name: rcName, rewardType: rcType, rewardValue: Number(rcValue) || 100 }, token)
      setRcCode('')
      setRcName('')
      setRcMsg('已创建')
      load()
    } catch (err) {
      setRcMsg(err.message)
    }
  }
  async function rcBatch() {
    setRcMsg('')
    try {
      await adminRedeemBatch({ count: Number(batchCount) || 1, rewardType: batchType, rewardValue: Number(batchValue) || 100 }, token)
      setRcMsg('批量生成完成')
      load()
    } catch (err) {
      setRcMsg(err.message)
    }
  }
  async function rcToggle(id) {
    setError('')
    try {
      await adminRedeemToggle(id, token)
      load()
    } catch (err) {
      setError(err.message)
    }
  }
  async function rcDel(id) {
    if (!window.confirm('确定删除？')) return
    try {
      await adminRedeemDelete(id, token)
      load()
    } catch (err) {
      setError(err.message)
    }
  }

  if (!token) {
    return (
      <div className="admin">
        <div className="card form">
          <h2>管理员登录 🔐</h2>
          <form onSubmit={login}>
            <label className="field-label">管理员密码</label>
            <input className="input" type="password" placeholder="输入密码" value={password} onChange={(e) => setPassword(e.target.value)} />
            <button className="btn primary" type="submit">
              登录
            </button>
          </form>
          {error && <p className="note">{error}</p>}
          <button className="back-link" onClick={onBack}>
            ← 返回
          </button>
        </div>
      </div>
    )
  }

  if (!all) {
    return (
      <div className="admin">
        <div className="card">
          <p className="empty">加载中…</p>
        </div>
      </div>
    )
  }

  const items = {
    messages: all.messages,
    whispers: all.whispers,
    bottles: all.bottles,
    poems: all.poems,
  }
  const current = items[tab] || []

  return (
    <div className="admin">
      <div className="admin-head">
        <button className="back-link" onClick={onBack}>
          ← 返回前台
        </button>
        <button className="btn ghost" onClick={logout}>
          退出登录
        </button>
      </div>

      <div className="card">
        <h2>双盲诗匹配码 🎫</h2>
        <p className="hint">
          今日已发 {codes?.todayUnused ?? 0} / {codes?.dailyCodeLimit ?? 10}（未使用）
        </p>
        <button className="btn primary" onClick={gen}>
          生成一个匹配码
        </button>
        {codes && (
          <div className="code-list">
            {[...codes.codes].reverse().map((c) => (
              <div className="code-row" key={c.code}>
                <code>{c.code}</code>
                <span className={c.used ? 'code-used' : 'code-ok'}>{c.used ? '已使用' : '未使用'}</span>
                <span className="muted">{c.date}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="card">
        <h2>兑换码管理 🎁</h2>
        <div className="form">
          <div className="btn-row">
            <input className="input" placeholder="兑换码（如 VIP2024）" value={rcCode} maxLength={20} onChange={(e) => setRcCode(e.target.value.toUpperCase())} />
            <input className="input" placeholder="名称（可选）" value={rcName} maxLength={40} onChange={(e) => setRcName(e.target.value)} />
          </div>
          <div className="btn-row">
            <select className="input" value={rcType} onChange={(e) => setRcType(e.target.value)}>
              <option value="coin">钓鱼金币</option>
              <option value="bait">鱼饵</option>
              <option value="rod">鱼竿</option>
              <option value="fish">鱼类</option>
              <option value="deco">装饰</option>
              <option value="item">道具</option>
            </select>
            <input className="input" placeholder="奖励数值" value={rcValue} onChange={(e) => setRcValue(e.target.value)} />
            <button className="btn primary" onClick={rcCreate} disabled={!rcCode.trim()}>
              创建
            </button>
          </div>
          <div className="btn-row">
            <input className="input" placeholder="批量数量" value={batchCount} onChange={(e) => setBatchCount(e.target.value)} />
            <select className="input" value={batchType} onChange={(e) => setBatchType(e.target.value)}>
              <option value="coin">金币</option>
              <option value="bait">鱼饵</option>
              <option value="rod">鱼竿</option>
              <option value="fish">鱼类</option>
              <option value="deco">装饰</option>
              <option value="item">道具</option>
            </select>
            <input className="input" placeholder="奖励数值" value={batchValue} onChange={(e) => setBatchValue(e.target.value)} />
            <button className="btn ghost" onClick={rcBatch}>
              批量生成
            </button>
          </div>
          {rcMsg && <p className="note">{rcMsg}</p>}
        </div>
        {redeem && (
          <div className="code-list">
            <p className="hint">
              共 {redeem.codes.length} 个兑换码 · 已兑换 {redeem.records.length} 次
            </p>
            {[...redeem.codes].reverse().map((c) => (
              <div className="code-row" key={c.id}>
                <code>{c.code}</code>
                <span className="muted">
                  {c.rewardType}×{c.rewardValue}
                </span>
                <span className={c.status === 'active' ? 'code-ok' : 'code-used'}>
                  {c.status === 'active' ? '启用' : '禁用'}
                </span>
                <span className="muted">
                  {c.usedCount}/{c.maxUses}
                </span>
                <button className="btn ghost" onClick={() => rcToggle(c.id)}>
                  {c.status === 'active' ? '禁用' : '启用'}
                </button>
                <button className="btn danger" onClick={() => rcDel(c.id)}>
                  删除
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="card">
        <h2>修改管理员密码 🔑</h2>
        <form className="form" onSubmit={changePwd}>
          <label className="field-label">旧密码</label>
          <input className="input" type="password" placeholder="输入当前密码" value={oldPwd} onChange={(e) => setOldPwd(e.target.value)} />
          <label className="field-label">新密码（至少 8 位，含大写、小写、数字）</label>
          <input className="input" type="password" placeholder="输入新密码" value={newPwd} onChange={(e) => setNewPwd(e.target.value)} />
          <label className="field-label">确认新密码</label>
          <input className="input" type="password" placeholder="再输一次新密码" value={newPwd2} onChange={(e) => setNewPwd2(e.target.value)} />
          <button className="btn primary" type="submit">
            修改密码
          </button>
        </form>
        {pwdMsg && <p className="note">{pwdMsg}</p>}
      </div>

      {error && <p className="note">{error}</p>}

      <div className="seg">
        <button className={`seg-btn ${tab === 'messages' ? 'active' : ''}`} onClick={() => setTab('messages')}>
          公开留言 ({items.messages.length})
        </button>
        <button className={`seg-btn ${tab === 'whispers' ? 'active' : ''}`} onClick={() => setTab('whispers')}>
          悄悄话 ({items.whispers.length})
        </button>
        <button className={`seg-btn ${tab === 'bottles' ? 'active' : ''}`} onClick={() => setTab('bottles')}>
          漂流瓶 ({items.bottles.length})
        </button>
        <button className={`seg-btn ${tab === 'poems' ? 'active' : ''}`} onClick={() => setTab('poems')}>
          双盲诗 ({items.poems.length})
        </button>
      </div>

      <div className="admin-list">
        {tab === 'messages' &&
          items.messages.map((m) => (
            <div className="admin-item" key={m.id}>
              <div className="admin-item-head">
                <strong>
                  {m.nickname}
                  {m.pinned && <span className="pin-tag">📌 置顶</span>}
                </strong>
                <span className="muted">👍 {m.likes || 0} · {timeAgo(m.createdAt)}</span>
              </div>
              <p>{m.content}</p>
              <div className="btn-row">
                <button className="btn ghost" onClick={() => togglePin(m)}>
                  {m.pinned ? '取消置顶' : '置顶'}
                </button>
                <button className="btn danger" onClick={() => del('message', m.id)}>
                  删除
                </button>
              </div>
            </div>
          ))}
        {tab === 'whispers' &&
          items.whispers.map((w) => (
            <div className="admin-item" key={w.id}>
              <div className="admin-item-head">
                <strong>
                  {w.nickname} → {w.to}
                </strong>
                <span className="muted">{timeAgo(w.createdAt)}</span>
              </div>
              <p>{w.content}</p>
              {w.encrypted && <p className="muted">🔒 密码：{w.passcode}</p>}
              <button className="btn danger" onClick={() => del('whisper', w.id)}>
                删除
              </button>
            </div>
          ))}
        {tab === 'bottles' &&
          items.bottles.map((b) => (
            <div className="admin-item" key={b.id}>
              <div className="admin-item-head">
                <strong>{b.nickname}</strong>
                <span className="muted">
                  {b.status === 'floating' ? '漂浮中' : '被捞起'} · {timeAgo(b.createdAt)}
                </span>
              </div>
              <p>{b.content}</p>
              {b.replies.map((r) => (
                <p key={r.id} className="muted">
                  ↳ {r.nickname}：{r.content}
                </p>
              ))}
              <button className="btn danger" onClick={() => del('bottle', b.id)}>
                删除
              </button>
            </div>
          ))}
        {tab === 'poems' &&
          items.poems.map((p) => (
            <div className="admin-item" key={p.id}>
              <div className="admin-item-head">
                <strong>《{p.theme}》</strong>
                <span className="muted">
                  {p.matchType === 'async' ? '入库' : '在线'} · {p.mode === 'whole' ? '一首一首' : '一句一句'} · {p.status} · {(p.players || []).map((x) => x.nickname).join(' & ')}
                </span>
              </div>
              {(p.lines || []).map((l, i) => (
                <p key={i}>
                  {i + 1}. {l.text}
                </p>
              ))}
              {(p.works || []).map((w, i) => (
                <p key={i} style={{ whiteSpace: 'pre-wrap' }}>
                  第 {i + 1} 首：{w.text}
                </p>
              ))}
              <button className="btn danger" onClick={() => del('poem', p.id)}>
                删除
              </button>
            </div>
          ))}
        {current.length === 0 && <p className="empty">暂无内容</p>}
      </div>
    </div>
  )
}
