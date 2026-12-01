// 数据访问层：统一走同源 /api。
// 本地开发由 Vite proxy 转发到 3001；生产由后端一体托管（同源）。
const API = import.meta.env.VITE_API || ''

async function request(path, options = {}) {
  const res = await fetch(`${API}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.error || '请求失败')
  }
  return res.json()
}

// —— 公开留言 ——
export const fetchMessages = () => request('/api/messages')
export const postMessage = (nickname, content, deviceId, color) =>
  request('/api/messages', { method: 'POST', body: JSON.stringify({ nickname, content, deviceId, color }) })
export const likeMessage = (id) => request(`/api/messages/${id}/like`, { method: 'POST' })
export const replyMessage = (id, nickname, content) =>
  request(`/api/messages/${id}/reply`, { method: 'POST', body: JSON.stringify({ nickname, content }) })
export const pinMessage = (id, token) =>
  request(`/api/messages/${id}/pin`, { method: 'POST', headers: { 'x-admin-token': token } })
export const unpinMessage = (id, token) =>
  request(`/api/messages/${id}/unpin`, { method: 'POST', headers: { 'x-admin-token': token } })

// —— 测试统计 ——
export const fetchQuizStats = (quizId) => request(`/api/quiz/stats?quizId=${encodeURIComponent(quizId)}`)
export const postQuizResult = (quizId, result) =>
  request('/api/quiz/result', { method: 'POST', body: JSON.stringify({ quizId, result }) })

// —— 悄悄话（想对 xxx 说的话） ——
export const postWhisper = (to, content, nickname, passcode) =>
  request('/api/whispers', { method: 'POST', body: JSON.stringify({ to, content, nickname, passcode }) })
export const searchWhispers = (to) => request(`/api/whispers?to=${encodeURIComponent(to)}`)
export const unlockWhisper = (id, passcode) =>
  request(`/api/whispers/${id}/unlock`, { method: 'POST', body: JSON.stringify({ passcode }) })

// —— 漂流瓶 ——
export const postBottle = (content, nickname) =>
  request('/api/bottles', { method: 'POST', body: JSON.stringify({ content, nickname }) })
export const fetchBottleCount = () => request('/api/bottles/count')
export const pickBottle = () => request('/api/bottles/pick', { method: 'POST' })
export const replyBottle = (id, content, nickname) =>
  request(`/api/bottles/${id}/reply`, { method: 'POST', body: JSON.stringify({ content, nickname }) })
export const returnBottle = (id) => request(`/api/bottles/${id}/return`, { method: 'POST' })
export const keepBottle = (id) => request(`/api/bottles/${id}/keep`, { method: 'POST' })

// —— 双盲诗（匹配：live 在线 / async 入库；创作：一句一句 / 一首一首） ——
export const createPoem = (nickname, theme, mode, totalLines, code) =>
  request('/api/poems', { method: 'POST', body: JSON.stringify({ nickname, theme, mode, matchType: 'live', totalLines, code }) })
export const joinPoem = (nickname, code) =>
  request('/api/poems/join', { method: 'POST', body: JSON.stringify({ nickname, code }) })
export const randomJoinPoem = (nickname, theme, mode, totalLines) =>
  request('/api/poems/random-join', { method: 'POST', body: JSON.stringify({ nickname, theme, mode, totalLines }) })
export const writeLine = (poemId, playerId, text) =>
  request(`/api/poems/${poemId}/line`, { method: 'POST', body: JSON.stringify({ playerId, text }) })
export const writeWhole = (poemId, playerId, text) =>
  request(`/api/poems/${poemId}/whole`, { method: 'POST', body: JSON.stringify({ playerId, text }) })
export const fetchPoem = (poemId, playerId) =>
  request(`/api/poems/${poemId}?playerId=${encodeURIComponent(playerId)}`)
export const genPoemCode = () => request('/api/poems/gencode', { method: 'POST' })
export const submitAsyncPoem = (nickname, theme, mode, content, code) =>
  request('/api/poems/async', { method: 'POST', body: JSON.stringify({ nickname, theme, mode, content, code }) })
export const fetchDonePoems = () => request('/api/poems/done')

// —— 管理员 ——
export const adminLogin = (password) =>
  request('/api/admin/login', { method: 'POST', body: JSON.stringify({ password }) })
export const adminFetchAll = (token) => request('/api/admin/all', { headers: { 'x-admin-token': token } })
export const adminFetchCodes = (token) => request('/api/admin/codes', { headers: { 'x-admin-token': token } })
export const adminGenCode = (token) =>
  request('/api/admin/codes', { method: 'POST', headers: { 'x-admin-token': token } })
export const adminDelete = (type, id, token) =>
  request(`/api/admin/${type}/${id}`, { method: 'DELETE', headers: { 'x-admin-token': token } })
export const changeAdminPassword = (oldPassword, newPassword, token) =>
  request('/api/admin/password', {
    method: 'POST',
    headers: { 'x-admin-token': token },
    body: JSON.stringify({ oldPassword, newPassword }),
  })

// —— 兑换码 ——
export const redeemCode = (code, deviceId) =>
  request('/api/redeem', { method: 'POST', body: JSON.stringify({ code, deviceId }) })
export const adminRedeemList = (token) => request('/api/admin/redeem', { headers: { 'x-admin-token': token } })
export const adminRedeemCreate = (body, token) =>
  request('/api/admin/redeem', { method: 'POST', headers: { 'x-admin-token': token }, body: JSON.stringify(body) })
export const adminRedeemBatch = (body, token) =>
  request('/api/admin/redeem/batch', { method: 'POST', headers: { 'x-admin-token': token }, body: JSON.stringify(body) })
export const adminRedeemDelete = (id, token) =>
  request(`/api/admin/redeem/${id}`, { method: 'DELETE', headers: { 'x-admin-token': token } })
export const adminRedeemToggle = (id, token) =>
  request(`/api/admin/redeem/${id}/toggle`, { method: 'POST', headers: { 'x-admin-token': token } })

// SSE 订阅：onMessage 收到新留言，onStats 收到测试统计更新（{ quizId, stats }）
export function subscribe(onMessage, onStats) {
  const es = new EventSource(`${API}/api/messages/stream`)
  es.addEventListener('message', (e) => {
    try {
      onMessage(JSON.parse(e.data))
    } catch {
      /* ignore */
    }
  })
  es.addEventListener('quizStats', (e) => {
    try {
      onStats(JSON.parse(e.data))
    } catch {
      /* ignore */
    }
  })
  return es
}
