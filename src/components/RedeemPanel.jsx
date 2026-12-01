import { useState } from 'react'
import { redeemCode } from '../api.js'

function getDeviceId() {
  let id = localStorage.getItem('device_id')
  if (!id) {
    id = 'dev-' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36)
    localStorage.setItem('device_id', id)
  }
  return id
}

const REWARD_LABEL = {
  coin: '钓鱼金币',
  bait: '鱼饵',
  rod: '鱼竿',
  fish: '鱼类',
  deco: '装饰',
  item: '道具',
}

export default function RedeemPanel({ onClose }) {
  const [code, setCode] = useState('')
  const [msg, setMsg] = useState(null)
  const [ok, setOk] = useState(false)

  async function submit() {
    if (!code.trim()) return
    setMsg(null)
    try {
      const r = await redeemCode(code.trim(), getDeviceId())
      setOk(true)
      const label = REWARD_LABEL[r.rewardType] || r.rewardType
      setMsg(`兑换成功！获得「${r.name}」：${label} × ${r.rewardValue}`)
    } catch (err) {
      setOk(false)
      setMsg(err.message)
    }
  }

  return (
    <div className="arch-modal" onClick={onClose}>
      <div className="arch-pwd" onClick={(e) => e.stopPropagation()}>
        <div className="arch-pwd-title">◈ REDEEM CODE</div>
        <div className="arch-pwd-hint">输入兑换码，领取奖励：</div>
        <input
          className="arch-pwd-input"
          value={code}
          maxLength={20}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          placeholder="CODE"
          autoFocus
        />
        {msg && <div className={ok ? 'redeem-ok' : 'arch-pwd-error'}>{msg}</div>}
        <div className="arch-pwd-actions">
          <button className="btn ghost" onClick={onClose}>
            CLOSE
          </button>
          <button className="btn primary" onClick={submit} disabled={!code.trim()}>
            REDEEM
          </button>
        </div>
      </div>
    </div>
  )
}
