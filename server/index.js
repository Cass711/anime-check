// 娱乐小站后端：公开留言 + 悄悄话 + 漂流瓶 + 双盲诗 + 测试统计 + 管理员后台
// 数据存储：优先 Supabase（云端持久化），未配置时回退到本地 data.json
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { fileURLToPath } from 'node:url'
import { createClient } from '@supabase/supabase-js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DIST_DIR = path.join(__dirname, '..', 'dist')
const DATA_FILE = path.join(process.env.DATA_DIR || __dirname, 'data.json')
const PORT = process.env.PORT || 3001

const SUPABASE_URL = process.env.SUPABASE_URL || ''
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_KEY || ''
const supabase =
  SUPABASE_URL && SUPABASE_SERVICE_KEY ? createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY) : null

const BOTTLE_PICK_TIMEOUT = 10 * 60 * 1000 // 漂流瓶被捞后 10 分钟未处理自动回海
const MAX_LOGIN_ATTEMPTS = 3 // 连续登录失败上限
const LOGIN_LOCK_MS = 30 * 60 * 1000 // 失败锁定 30 分钟
const TOKEN_TTL_MS = 12 * 60 * 60 * 1000 // 管理员 token 有效期 12 小时

let data = {
  messages: [],
  quizStats: {},
  whispers: [],
  bottles: [],
  poems: [],
  poemCodes: [],
  devices: {},
  loginLogs: [],
  redeemCodes: [],
  redeemRecords: [],
  admin: { passwordHash: null, salt: null, dailyCodeLimit: 10 },
}

function normalizeData(parsed) {
  const base = {
    messages: [],
    quizStats: {},
    whispers: [],
    bottles: [],
    poems: [],
    poemCodes: [],
    devices: {},
    loginLogs: [],
    redeemCodes: [],
    redeemRecords: [],
    admin: { passwordHash: null, salt: null, dailyCodeLimit: 10 },
  }
  const merged = {
    ...base,
    ...(parsed || {}),
    admin: { ...base.admin, ...((parsed && parsed.admin) || {}) },
  }
  merged.messages = (Array.isArray(merged.messages) ? merged.messages : []).map((m) => ({
    likes: 0,
    pinned: false,
    pinnedAt: null,
    replies: [],
    color: null,
    ...m,
  }))
  merged.quizStats = merged.quizStats || {}
  merged.whispers = Array.isArray(merged.whispers) ? merged.whispers : []
  merged.bottles = Array.isArray(merged.bottles) ? merged.bottles : []
  merged.poems = (Array.isArray(merged.poems) ? merged.poems : []).map((p) => ({
    mode: 'line',
    matchType: 'live',
    totalLines: 2,
    players: [],
    lines: [],
    works: [],
    ...p,
  }))
  merged.poemCodes = Array.isArray(merged.poemCodes) ? merged.poemCodes : []
  merged.devices = merged.devices || {}
  merged.loginLogs = Array.isArray(merged.loginLogs) ? merged.loginLogs : []
  merged.redeemCodes = Array.isArray(merged.redeemCodes) ? merged.redeemCodes : []
  merged.redeemRecords = Array.isArray(merged.redeemRecords) ? merged.redeemRecords : []
  return merged
}

async function load() {
  if (supabase) {
    try {
      const { data: row, error } = await supabase.from('kv').select('value').eq('key', 'data').single()
      if (!error && row && row.value) {
        data = normalizeData(row.value)
        return
      }
      if (error && error.code !== 'PGRST116') {
        console.error('读取 Supabase 失败:', error.message)
      }
    } catch (e) {
      console.error('读取 Supabase 失败:', e.message)
    }
    return
  }
  try {
    if (fs.existsSync(DATA_FILE)) {
      data = normalizeData(JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')))
    }
  } catch (e) {
    console.error('读取数据失败，使用空数据:', e.message)
  }
}

let saveChain = Promise.resolve()
function save() {
  if (supabase) {
    const snapshot = JSON.parse(JSON.stringify(data))
    saveChain = saveChain
      .then(() =>
        supabase.from('kv').upsert({ key: 'data', value: snapshot, updated_at: new Date().toISOString() }),
      )
      .catch((e) => console.error('Supabase 写入失败:', e.message))
    return
  }
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8')
  } catch (e) {
    console.error('保存数据失败:', e.message)
  }
}

await load()

// —— 密码安全（scrypt + 随机盐，抗暴力破解） ——
function genSalt() {
  return crypto.randomBytes(16).toString('hex')
}

function hashPassword(password, salt) {
  return crypto.scryptSync(password, salt, 64).toString('hex')
}

function genStrongPassword(len = 16) {
  const upper = 'ABCDEFGHJKLMNPQRSTUVWXYZ'
  const lower = 'abcdefghijkmnopqrstuvwxyz'
  const digits = '23456789'
  const special = '!@#$%^&*'
  const all = upper + lower + digits + special
  const pick = (set) => set[Math.floor(Math.random() * set.length)]
  const chars = [pick(upper), pick(lower), pick(digits), pick(special)]
  while (chars.length < len) chars.push(pick(all))
  for (let i = chars.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[chars[i], chars[j]] = [chars[j], chars[i]]
  }
  return chars.join('')
}

function isStrongPassword(p) {
  return (
    typeof p === 'string' &&
    p.length >= 8 &&
    /[a-z]/.test(p) &&
    /[A-Z]/.test(p) &&
    /[0-9]/.test(p)
  )
}

// 首次启动（或旧的明文密码结构）→ 生成随机强密码，仅打印一次
if (!data.admin.passwordHash) {
  const pwd = genStrongPassword()
  const salt = genSalt()
  data.admin.passwordHash = hashPassword(pwd, salt)
  data.admin.salt = salt
  delete data.admin.password
  save()
  console.log('🔐 已初始化管理员账号（初始密码仅此处显示一次，请登录后尽快修改）')
  console.log('   初始密码: ' + pwd)
}

const clients = new Set() // SSE 连接
const adminTokens = new Map() // token -> 过期时间戳
const loginAttempts = new Map() // ip -> { count, lockedUntil }

function broadcast(event, payload) {
  const frame = `event: ${event}\ndata: ${JSON.stringify(payload)}\n\n`
  for (const res of clients) {
    try {
      res.write(frame)
    } catch {
      /* ignore */
    }
  }
}

function sendJson(res, code, obj) {
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8' })
  res.end(JSON.stringify(obj))
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = []
    let size = 0
    req.on('data', (c) => {
      chunks.push(c)
      size += c.length
      if (size > 1e6) reject(new Error('body too large'))
    })
    req.on('end', () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'))
      } catch (e) {
        reject(e)
      }
    })
    req.on('error', reject)
  })
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.json': 'application/json; charset=utf-8',
}

function serveStatic(req, res, pathname) {
  if (!fs.existsSync(DIST_DIR)) {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' })
    res.end('前端尚未构建，请先运行 pnpm build')
    return
  }
  const safePath = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '')
  const filePath = path.join(DIST_DIR, safePath)
  if (filePath !== DIST_DIR && !filePath.startsWith(DIST_DIR + path.sep)) {
    res.writeHead(403)
    res.end('Forbidden')
    return
  }
  fs.readFile(filePath, (err, data) => {
    if (err) {
      fs.readFile(path.join(DIST_DIR, 'index.html'), (err2, html) => {
        if (err2) {
          res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' })
          res.end('Not found')
          return
        }
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache, no-store' })
        res.end(html)
      })
      return
    }
    const ext = path.extname(filePath).toLowerCase()
    const cacheControl = ext === '.html' ? 'no-cache, no-store' : 'public, max-age=31536000, immutable'
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream', 'Cache-Control': cacheControl })
    res.end(data)
  })
}

function genId(prefix = '') {
  return `${prefix}${Date.now().toString(36)}-${crypto.randomBytes(3).toString('hex')}`
}

function genCode(len = 6) {
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'
  let s = ''
  for (let i = 0; i < len; i++) s += chars[Math.floor(Math.random() * chars.length)]
  return s
}

function todayStr() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

// 双盲诗：针对某个玩家返回局视图（writing 时不泄露任何行内容，保证"双盲"）
function poemView(poem, playerId) {
  // 兼容旧格式（无 players 字段的异步诗，如 { firstLine, secondLine }）
  if (!Array.isArray(poem.players)) {
    if (poem.firstLine || poem.secondLine) {
      const lines = [{ text: poem.firstLine, author: poem.firstAuthor }]
      if (poem.secondLine) lines.push({ text: poem.secondLine, author: poem.secondAuthor })
      return {
        id: poem.id,
        status: poem.status,
        theme: poem.theme || '无题',
        mode: 'line',
        matchType: 'async',
        totalLines: 2,
        players: [poem.firstAuthor || '匿名', poem.secondAuthor || '匿名'],
        lines,
      }
    }
    return null
  }
  const base = {
    id: poem.id,
    status: poem.status,
    theme: poem.theme,
    mode: poem.mode || 'line',
    matchType: poem.matchType || 'live',
    totalLines: poem.totalLines,
    players: poem.players.map((p) => p.nickname),
  }
  if (poem.status === 'waiting') {
    return { ...base, waiting: true }
  }
  if (poem.status === 'open') {
    return { ...base, open: true }
  }
  if (poem.status === 'writing') {
    const myIndex = poem.players.findIndex((p) => p.id === playerId)
    const writing = {
      ...base,
      myIndex,
      myTurn: myIndex >= 0 && myIndex === poem.currentTurn,
    }
    if (poem.mode === 'whole') {
      return { ...writing, worksSubmitted: (poem.works || []).length }
    }
    return { ...writing, linesWritten: (poem.lines || []).length }
  }
  if (poem.mode === 'whole') {
    return {
      ...base,
      works: (poem.works || []).map((w) => ({ text: w.text, author: poem.players[w.authorIndex]?.nickname })),
    }
  }
  return {
    ...base,
    lines: (poem.lines || []).map((l) => ({ text: l.text, author: poem.players[l.authorIndex]?.nickname })),
  }
}

function clientIp(req) {
  return req.socket.remoteAddress || 'unknown'
}

function isAdmin(req) {
  const token = req.headers['x-admin-token'] || ''
  const exp = adminTokens.get(token)
  if (!exp) return false
  if (Date.now() > exp) {
    adminTokens.delete(token)
    return false
  }
  return true
}

function recycleBottles() {
  const now = Date.now()
  data.bottles.forEach((b) => {
    if (b.status === 'picked' && now - (b.pickedAt || 0) > BOTTLE_PICK_TIMEOUT) {
      b.status = 'floating'
      b.pickedAt = null
    }
  })
}

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, x-admin-token')

  if (req.method === 'OPTIONS') {
    res.writeHead(204)
    res.end()
    return
  }

  const url = new URL(req.url, `http://${req.headers.host}`)
  const pathname = url.pathname
  const parts = pathname.split('/').filter(Boolean)

  // —— SSE ——
  if (pathname === '/api/messages/stream') {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    })
    res.write('retry: 3000\n\n')
    const heartbeat = setInterval(() => {
      try {
        res.write(': ping\n\n')
      } catch {
        /* ignore */
      }
    }, 15000)
    clients.add(res)
    req.on('close', () => {
      clearInterval(heartbeat)
      clients.delete(res)
    })
    return
  }

  // —— 公开留言 ——
  const PIN_LIMIT = 5

  function sortMessages(list) {
    return [...list].sort((a, b) => {
      if (a.pinned && !b.pinned) return -1
      if (!a.pinned && b.pinned) return 1
      if (a.pinned && b.pinned) return (b.pinnedAt || 0) - (a.pinnedAt || 0)
      if ((b.likes || 0) !== (a.likes || 0)) return (b.likes || 0) - (a.likes || 0)
      return b.createdAt - a.createdAt
    })
  }

  if (pathname === '/api/messages' && req.method === 'GET') {
    sendJson(res, 200, sortMessages(data.messages))
    return
  }
  if (pathname === '/api/messages' && req.method === 'POST') {
    readBody(req)
      .then((body) => {
        const nickname = String(body.nickname || '').trim().slice(0, 20)
        const content = String(body.content || '').trim().slice(0, 500)
        const deviceId = String(body.deviceId || '').trim().slice(0, 64)
        const color = String(body.color || '').trim().slice(0, 20)
        if (!content) return sendJson(res, 400, { error: '内容不能为空' })

        const finalNick = nickname || '匿名'

        // 用户名唯一绑定（IP + 设备，类似登录制）
        if (deviceId && nickname) {
          const ip = clientIp(req)
          const bound = data.devices[deviceId]
          if (bound && bound.nickname !== finalNick) {
            return sendJson(res, 409, { error: `此设备已绑定用户名「${bound.nickname}」，无法更换。` })
          }
          if (!bound) {
            data.devices[deviceId] = { nickname: finalNick, ip, createdAt: Date.now() }
          }
        }

        const message = {
          id: genId('m-'),
          nickname: finalNick,
          content,
          createdAt: Date.now(),
          likes: 0,
          pinned: false,
          pinnedAt: null,
          replies: [],
          color: color || null,
        }
        data.messages.push(message)
        if (data.messages.length > 500) data.messages = data.messages.slice(-500)
        save()
        broadcast('message', message)
        sendJson(res, 201, message)
      })
      .catch(() => sendJson(res, 400, { error: '请求体解析失败' }))
    return
  }
  // 回复留言
  if (parts[0] === 'api' && parts[1] === 'messages' && parts[3] === 'reply' && req.method === 'POST') {
    readBody(req)
      .then((body) => {
        const msg = data.messages.find((m) => m.id === parts[2])
        if (!msg) return sendJson(res, 404, { error: '留言不存在' })
        const nickname = String(body.nickname || '').trim().slice(0, 20)
        const content = String(body.content || '').trim().slice(0, 500)
        if (!content) return sendJson(res, 400, { error: '回复不能为空' })
        const reply = {
          id: genId('r-'),
          nickname: nickname || '匿名',
          content,
          createdAt: Date.now(),
        }
        msg.replies = msg.replies || []
        msg.replies.push(reply)
        save()
        sendJson(res, 201, reply)
      })
      .catch(() => sendJson(res, 400, { error: '请求体解析失败' }))
    return
  }
  // 点赞 / 置顶 / 取消置顶
  if (parts[0] === 'api' && parts[1] === 'messages' && parts[3] && req.method === 'POST') {
    const msg = data.messages.find((m) => m.id === parts[2])
    if (!msg) return sendJson(res, 404, { error: '留言不存在' })
    if (parts[3] === 'like') {
      msg.likes = (msg.likes || 0) + 1
      save()
      return sendJson(res, 200, msg)
    }
    if (parts[3] === 'pin') {
      if (!isAdmin(req)) return sendJson(res, 401, { error: '未登录' })
      if (msg.pinned) return sendJson(res, 400, { error: '这条已经置顶了' })
      const pinnedCount = data.messages.filter((m) => m.pinned).length
      if (pinnedCount >= PIN_LIMIT) return sendJson(res, 400, { error: `置顶已达上限（${PIN_LIMIT} 条）` })
      msg.pinned = true
      msg.pinnedAt = Date.now()
      save()
      return sendJson(res, 200, msg)
    }
    if (parts[3] === 'unpin') {
      if (!isAdmin(req)) return sendJson(res, 401, { error: '未登录' })
      msg.pinned = false
      msg.pinnedAt = null
      save()
      return sendJson(res, 200, msg)
    }
    return sendJson(res, 404, { error: '未知操作' })
  }

  // —— 测试统计 ——
  if (pathname === '/api/quiz/stats' && req.method === 'GET') {
    const quizId = url.searchParams.get('quizId') || 'default'
    sendJson(res, 200, data.quizStats[quizId] || { total: 0, counts: {} })
    return
  }
  if (pathname === '/api/quiz/result' && req.method === 'POST') {
    readBody(req)
      .then((body) => {
        const quizId = String(body.quizId || 'default').trim()
        const result = String(body.result || '').trim()
        if (!result) return sendJson(res, 400, { error: '缺少结果' })
        const stats = data.quizStats[quizId] || (data.quizStats[quizId] = { total: 0, counts: {} })
        stats.total += 1
        stats.counts[result] = (stats.counts[result] || 0) + 1
        save()
        broadcast('quizStats', { quizId, stats })
        sendJson(res, 200, stats)
      })
      .catch(() => sendJson(res, 400, { error: '请求体解析失败' }))
    return
  }

  // —— 悄悄话（想对 xxx 说的话） ——
  if (pathname === '/api/whispers' && req.method === 'POST') {
    readBody(req)
      .then((body) => {
        const to = String(body.to || '').trim().slice(0, 30)
        const content = String(body.content || '').trim().slice(0, 1000)
        const nickname = String(body.nickname || '').trim().slice(0, 20)
        const passcode = String(body.passcode || '').trim()
        if (!to) return sendJson(res, 400, { error: '要填对方的名字' })
        if (!content) return sendJson(res, 400, { error: '内容不能为空' })
        if (passcode && !/^\d{4}$/.test(passcode)) return sendJson(res, 400, { error: '密码必须是 4 位数字' })
        const whisper = {
          id: genId('w-'),
          to,
          nickname: nickname || '匿名',
          content,
          encrypted: !!passcode,
          passcode: passcode || null,
          createdAt: Date.now(),
        }
        data.whispers.push(whisper)
        if (data.whispers.length > 2000) data.whispers = data.whispers.slice(-2000)
        save()
        sendJson(res, 201, { id: whisper.id, to: whisper.to, encrypted: whisper.encrypted })
      })
      .catch(() => sendJson(res, 400, { error: '请求体解析失败' }))
    return
  }
  if (pathname === '/api/whispers' && req.method === 'GET') {
    const to = (url.searchParams.get('to') || '').trim()
    if (!to) return sendJson(res, 400, { error: '缺少名字' })
    const list = data.whispers
      .filter((w) => w.to === to)
      .map((w) => ({
        id: w.id,
        to: w.to,
        nickname: w.nickname,
        encrypted: w.encrypted,
        createdAt: w.createdAt,
        content: w.encrypted ? null : w.content,
      }))
    sendJson(res, 200, list)
    return
  }
  if (parts[0] === 'api' && parts[1] === 'whispers' && parts[3] === 'unlock' && req.method === 'POST') {
    readBody(req)
      .then((body) => {
        const w = data.whispers.find((x) => x.id === parts[2])
        if (!w) return sendJson(res, 404, { error: '没有这条留言' })
        if (!w.encrypted) return sendJson(res, 200, { content: w.content, nickname: w.nickname, createdAt: w.createdAt })
        if (String(body.passcode || '') === w.passcode) {
          return sendJson(res, 200, { content: w.content, nickname: w.nickname, createdAt: w.createdAt })
        }
        sendJson(res, 401, { error: '密码不对' })
      })
      .catch(() => sendJson(res, 400, { error: '请求体解析失败' }))
    return
  }

  // —— 漂流瓶 ——
  if (pathname === '/api/bottles' && req.method === 'POST') {
    readBody(req)
      .then((body) => {
        const content = String(body.content || '').trim().slice(0, 1000)
        const nickname = String(body.nickname || '').trim().slice(0, 20)
        if (!content) return sendJson(res, 400, { error: '内容不能为空' })
        data.bottles.push({
          id: genId('b-'),
          content,
          nickname: nickname || '匿名',
          replies: [],
          status: 'floating',
          createdAt: Date.now(),
          pickedAt: null,
        })
        if (data.bottles.length > 2000) data.bottles = data.bottles.slice(-2000)
        save()
        sendJson(res, 201, { ok: true })
      })
      .catch(() => sendJson(res, 400, { error: '请求体解析失败' }))
    return
  }
  if (pathname === '/api/bottles/count' && req.method === 'GET') {
    recycleBottles()
    sendJson(res, 200, { floating: data.bottles.filter((b) => b.status === 'floating').length })
    return
  }
  if (pathname === '/api/bottles/pick' && req.method === 'POST') {
    recycleBottles()
    const floating = data.bottles.filter((b) => b.status === 'floating')
    if (floating.length === 0) return sendJson(res, 200, { none: true })
    const bottle = floating[Math.floor(Math.random() * floating.length)]
    bottle.status = 'picked'
    bottle.pickedAt = Date.now()
    save()
    sendJson(res, 200, {
      id: bottle.id,
      content: bottle.content,
      nickname: bottle.nickname,
      replies: bottle.replies,
      createdAt: bottle.createdAt,
    })
    return
  }
  if (parts[0] === 'api' && parts[1] === 'bottles' && parts[3] && req.method === 'POST') {
    const bottle = data.bottles.find((b) => b.id === parts[2])
    if (!bottle) return sendJson(res, 404, { error: '瓶子不存在' })
    if (parts[3] === 'reply') {
      readBody(req)
        .then((body) => {
          const content = String(body.content || '').trim().slice(0, 500)
          const nickname = String(body.nickname || '').trim().slice(0, 20)
          if (!content) return sendJson(res, 400, { error: '回复不能为空' })
          bottle.replies.push({ id: genId('r-'), content, nickname: nickname || '匿名', createdAt: Date.now() })
          save()
          sendJson(res, 200, bottle)
        })
        .catch(() => sendJson(res, 400, { error: '请求体解析失败' }))
      return
    }
    if (parts[3] === 'return') {
      bottle.status = 'floating'
      bottle.pickedAt = null
      save()
      sendJson(res, 200, { ok: true })
      return
    }
    if (parts[3] === 'keep') {
      data.bottles = data.bottles.filter((b) => b.id !== bottle.id)
      save()
      sendJson(res, 200, { ok: true })
      return
    }
    sendJson(res, 404, { error: '未知操作' })
    return
  }

  // —— 双盲诗 ——
  // 匹配方式：live 在线等匹配 / async 写完入库系统配对；创作：line 一句一句 / whole 一首一首
  if (pathname === '/api/poems/gencode' && req.method === 'POST') {
    // 开放随机匹配码（无需管理员）
    sendJson(res, 200, { code: genCode(6) })
    return
  }
  if (pathname === '/api/poems' && req.method === 'POST') {
    readBody(req)
      .then((body) => {
        const nickname = String(body.nickname || '').trim().slice(0, 20) || '匿名'
        const theme = String(body.theme || '').trim().slice(0, 100) || '无题'
        const mode = body.mode === 'whole' ? 'whole' : 'line'
        const matchType = body.matchType === 'async' ? 'async' : 'live'
        const totalLines = Math.min(20, Math.max(2, Number(body.totalLines) || 4))
        const code = String(body.code || '').trim().toUpperCase() || null

        const creatorId = genId('p-')
        const poem = {
          id: genId('poem-'),
          theme,
          mode,
          matchType,
          totalLines,
          code,
          status: 'waiting',
          players: [{ id: creatorId, nickname }],
          lines: [],
          works: [],
          currentTurn: 0,
          createdAt: Date.now(),
        }
        data.poems.push(poem)
        save()
        sendJson(res, 201, { poemId: poem.id, playerId: creatorId })
      })
      .catch(() => sendJson(res, 400, { error: '请求体解析失败' }))
    return
  }
  if (pathname === '/api/poems/join' && req.method === 'POST') {
    readBody(req)
      .then((body) => {
        const nickname = String(body.nickname || '').trim().slice(0, 20) || '匿名'
        const matchCode = String(body.matchCode || '').trim().toUpperCase()
        const poem = data.poems.find((p) => p.status === 'waiting' && p.code === matchCode)
        if (!poem) return sendJson(res, 404, { error: '没找到可加入的诗局（码可能不对或已满）' })
        const playerId = genId('p-')
        poem.players.push({ id: playerId, nickname })
        poem.status = 'writing'
        poem.currentTurn = 0
        save()
        sendJson(res, 200, { poemId: poem.id, playerId })
      })
      .catch(() => sendJson(res, 400, { error: '请求体解析失败' }))
    return
  }
  if (pathname === '/api/poems/random-join' && req.method === 'POST') {
    readBody(req)
      .then((body) => {
        const nickname = String(body.nickname || '').trim().slice(0, 20) || '匿名'
        const theme = String(body.theme || '').trim().slice(0, 100) || '无题'
        const mode = body.mode === 'whole' ? 'whole' : 'line'
        const totalLines = Math.min(20, Math.max(2, Number(body.totalLines) || 4))

        const waiting = data.poems.find((p) => p.status === 'waiting' && !p.code && p.mode === mode && p.matchType === 'live')
        if (waiting) {
          const playerId = genId('p-')
          waiting.players.push({ id: playerId, nickname })
          waiting.status = 'writing'
          waiting.currentTurn = 0
          save()
          return sendJson(res, 200, { poemId: waiting.id, playerId })
        }
        const creatorId = genId('p-')
        const poem = {
          id: genId('poem-'),
          theme,
          mode,
          matchType: 'live',
          totalLines,
          code: null,
          status: 'waiting',
          players: [{ id: creatorId, nickname }],
          lines: [],
          works: [],
          currentTurn: 0,
          createdAt: Date.now(),
        }
        data.poems.push(poem)
        save()
        sendJson(res, 201, { poemId: poem.id, playerId: creatorId, created: true })
      })
      .catch(() => sendJson(res, 400, { error: '请求体解析失败' }))
    return
  }
  if (parts[0] === 'api' && parts[1] === 'poems' && parts[3] === 'line' && req.method === 'POST') {
    readBody(req)
      .then((body) => {
        const poem = data.poems.find((p) => p.id === parts[2])
        if (!poem) return sendJson(res, 404, { error: '诗局不存在' })
        if (poem.status !== 'writing') return sendJson(res, 400, { error: '当前不在创作中' })
        const myIndex = poem.players.findIndex((p) => p.id === body.playerId)
        if (myIndex === -1) return sendJson(res, 403, { error: '你不是这个诗局的玩家' })
        if (myIndex !== poem.currentTurn) return sendJson(res, 400, { error: '还没轮到你' })
        const text = String(body.text || '').trim().slice(0, 200)
        if (!text) return sendJson(res, 400, { error: '不能留空' })
        poem.lines.push({ text, authorIndex: myIndex })
        poem.currentTurn = (poem.currentTurn + 1) % 2
        if (poem.lines.length >= poem.totalLines) poem.status = 'done'
        save()
        sendJson(res, 200, poemView(poem, body.playerId))
      })
      .catch(() => sendJson(res, 400, { error: '请求体解析失败' }))
    return
  }
  if (parts[0] === 'api' && parts[1] === 'poems' && parts[3] === 'whole' && req.method === 'POST') {
    readBody(req)
      .then((body) => {
        const poem = data.poems.find((p) => p.id === parts[2])
        if (!poem) return sendJson(res, 404, { error: '诗局不存在' })
        if (poem.status !== 'writing') return sendJson(res, 400, { error: '当前不在创作中' })
        const myIndex = poem.players.findIndex((p) => p.id === body.playerId)
        if (myIndex === -1) return sendJson(res, 403, { error: '你不是这个诗局的玩家' })
        if (myIndex !== poem.currentTurn) return sendJson(res, 400, { error: '还没轮到你' })
        const text = String(body.text || '').trim().slice(0, 2000)
        if (!text) return sendJson(res, 400, { error: '不能留空' })
        poem.works.push({ text, authorIndex: myIndex })
        poem.currentTurn = (poem.currentTurn + 1) % 2
        if (poem.works.length >= 2) poem.status = 'done'
        save()
        sendJson(res, 200, poemView(poem, body.playerId))
      })
      .catch(() => sendJson(res, 400, { error: '请求体解析失败' }))
    return
  }
  if (pathname === '/api/poems/async' && req.method === 'POST') {
    // 异步入库：写完入库，系统随机抽另一条入库诗配对
    readBody(req)
      .then((body) => {
        const nickname = String(body.nickname || '').trim().slice(0, 20) || '匿名'
        const theme = String(body.theme || '').trim().slice(0, 100) || '无题'
        const mode = body.mode === 'whole' ? 'whole' : 'line'
        const content = String(body.content || '').trim()
        const code = String(body.code || '').trim().toUpperCase() || null
        if (!content) return sendJson(res, 400, { error: '内容不能为空' })

        const partner = data.poems.find(
          (p) =>
            p.status === 'open' &&
            p.matchType === 'async' &&
            p.mode === mode &&
            (code ? p.code === code : !p.code),
        )

        const myPlayerId = genId('p-')
        if (partner) {
          const myIndex = partner.players.length
          partner.players.push({ id: myPlayerId, nickname })
          if (mode === 'line') {
            partner.lines.push({ text: content, authorIndex: myIndex })
          } else {
            partner.works.push({ text: content, authorIndex: myIndex })
          }
          partner.status = 'done'
          partner.completedAt = Date.now()
          save()
          return sendJson(res, 200, { ...poemView(partner, myPlayerId), matched: true })
        }

        const poem = {
          id: genId('poem-'),
          theme,
          mode,
          matchType: 'async',
          totalLines: 2,
          code,
          status: 'open',
          players: [{ id: myPlayerId, nickname }],
          lines: mode === 'line' ? [{ text: content, authorIndex: 0 }] : [],
          works: mode === 'whole' ? [{ text: content, authorIndex: 0 }] : [],
          currentTurn: 0,
          createdAt: Date.now(),
          completedAt: null,
        }
        data.poems.push(poem)
        save()
        sendJson(res, 201, { ...poemView(poem, myPlayerId), waiting: true })
      })
      .catch(() => sendJson(res, 400, { error: '请求体解析失败' }))
    return
  }
  if (pathname === '/api/poems/done' && req.method === 'GET') {
    const done = data.poems
      .filter((p) => p.status === 'done')
      .sort((a, b) => (b.completedAt || b.createdAt || 0) - (a.completedAt || a.createdAt || 0))
    sendJson(res, 200, done.map((p) => poemView(p, '')).filter(Boolean))
    return
  }
  if (parts[0] === 'api' && parts[1] === 'poems' && parts.length === 3 && req.method === 'GET') {
    const poem = data.poems.find((p) => p.id === parts[2])
    if (!poem) return sendJson(res, 404, { error: '诗局不存在' })
    sendJson(res, 200, poemView(poem, url.searchParams.get('playerId') || ''))
    return
  }

  // —— 管理员 ——
  if (pathname === '/api/admin/login' && req.method === 'POST') {
    readBody(req)
      .then((body) => {
        const ip = clientIp(req)
        const now = Date.now()
        const rec = loginAttempts.get(ip)

        function logLogin(result) {
          data.loginLogs.push({ ip, result, at: now })
          if (data.loginLogs.length > 200) data.loginLogs = data.loginLogs.slice(-200)
          save()
        }

        if (rec && rec.lockedUntil > now) {
          const left = Math.ceil((rec.lockedUntil - now) / 60000)
          logLogin('locked')
          return sendJson(res, 429, { error: `尝试次数过多，请 ${left} 分钟后再试` })
        }
        const password = String(body.password || '')
        const candidate = hashPassword(password, data.admin.salt)
        const ok = crypto.timingSafeEqual(
          Buffer.from(candidate, 'hex'),
          Buffer.from(data.admin.passwordHash, 'hex'),
        )
        if (!ok) {
          const count = rec ? rec.count + 1 : 1
          const lockedUntil = count >= MAX_LOGIN_ATTEMPTS ? now + LOGIN_LOCK_MS : rec?.lockedUntil || 0
          loginAttempts.set(ip, { count, lockedUntil })
          logLogin('fail')
          if (count >= MAX_LOGIN_ATTEMPTS) {
            return sendJson(res, 429, { error: '失败次数过多，账号已临时锁定 30 分钟' })
          }
          return sendJson(res, 401, { error: '密码错误' })
        }
        loginAttempts.delete(ip)
        logLogin('ok')
        const token = crypto.randomBytes(32).toString('hex')
        adminTokens.set(token, now + TOKEN_TTL_MS)
        sendJson(res, 200, { token })
      })
      .catch(() => sendJson(res, 400, { error: '请求体解析失败' }))
    return
  }
  if (pathname === '/api/admin/password' && req.method === 'POST') {
    if (!isAdmin(req)) return sendJson(res, 401, { error: '未登录' })
    readBody(req)
      .then((body) => {
        const oldPassword = String(body.oldPassword || '')
        const newPassword = String(body.newPassword || '')
        const oldOk = crypto.timingSafeEqual(
          Buffer.from(hashPassword(oldPassword, data.admin.salt), 'hex'),
          Buffer.from(data.admin.passwordHash, 'hex'),
        )
        if (!oldOk) return sendJson(res, 401, { error: '旧密码不对' })
        if (!isStrongPassword(newPassword)) {
          return sendJson(res, 400, { error: '新密码至少 8 位，且需包含大写字母、小写字母和数字' })
        }
        const salt = genSalt()
        data.admin.passwordHash = hashPassword(newPassword, salt)
        data.admin.salt = salt
        adminTokens.clear() // 改密后所有旧会话失效
        save()
        sendJson(res, 200, { ok: true })
      })
      .catch(() => sendJson(res, 400, { error: '请求体解析失败' }))
    return
  }
  if (pathname === '/api/admin/all' && req.method === 'GET') {
    if (!isAdmin(req)) return sendJson(res, 401, { error: '未登录' })
    sendJson(res, 200, {
      messages: data.messages,
      whispers: data.whispers,
      bottles: data.bottles,
      poems: data.poems,
      poemCodes: data.poemCodes,
      loginLogs: data.loginLogs,
      dailyCodeLimit: data.admin.dailyCodeLimit,
    })
    return
  }
  if (pathname === '/api/admin/codes' && req.method === 'GET') {
    if (!isAdmin(req)) return sendJson(res, 401, { error: '未登录' })
    const today = todayStr()
    const todayUnused = data.poemCodes.filter((c) => c.date === today && !c.used).length
    sendJson(res, 200, { codes: data.poemCodes, todayUnused, dailyCodeLimit: data.admin.dailyCodeLimit })
    return
  }
  if (pathname === '/api/admin/codes' && req.method === 'POST') {
    if (!isAdmin(req)) return sendJson(res, 401, { error: '未登录' })
    const today = todayStr()
    const todayUnused = data.poemCodes.filter((c) => c.date === today && !c.used).length
    if (todayUnused >= data.admin.dailyCodeLimit) {
      return sendJson(res, 429, { error: `今日匹配码名额已用完（上限 ${data.admin.dailyCodeLimit}）` })
    }
    const code = genCode(6)
    data.poemCodes.push({ code, date: today, createdAt: Date.now(), used: false, usedBy: null })
    save()
    sendJson(res, 201, { code, date: today })
    return
  }
  if (parts[0] === 'api' && parts[1] === 'admin' && parts.length === 4 && req.method === 'DELETE') {
    if (!isAdmin(req)) return sendJson(res, 401, { error: '未登录' })
    const type = parts[2]
    const id = parts[3]
    const collections = {
      message: () => (data.messages = data.messages.filter((x) => x.id !== id)),
      whisper: () => (data.whispers = data.whispers.filter((x) => x.id !== id)),
      bottle: () => (data.bottles = data.bottles.filter((x) => x.id !== id)),
      poem: () => (data.poems = data.poems.filter((x) => x.id !== id)),
      code: () => (data.poemCodes = data.poemCodes.filter((x) => x.code !== id)),
    }
    if (!collections[type]) return sendJson(res, 400, { error: '未知类型' })
    collections[type]()
    save()
    sendJson(res, 200, { ok: true })
    return
  }

  // —— 兑换码：玩家兑换（服务端验证 + 一次性兑换，原子操作） ——
  if (pathname === '/api/redeem' && req.method === 'POST') {
    readBody(req)
      .then((body) => {
        const code = String(body.code || '').trim().toUpperCase()
        const deviceId = String(body.deviceId || '').trim().slice(0, 64)
        if (!code) return sendJson(res, 400, { error: '请输入兑换码' })
        const c = data.redeemCodes.find((x) => x.code === code)
        if (!c) return sendJson(res, 404, { error: '兑换码不存在' })
        if (c.status === 'disabled') return sendJson(res, 403, { error: '兑换码暂不可用' })
        if (c.expiresAt && Date.now() > c.expiresAt) return sendJson(res, 410, { error: '兑换码已过期' })
        if (c.usedCount >= c.maxUses) return sendJson(res, 409, { error: '该兑换码已经被使用。' })
        c.usedCount += 1
        const record = {
          id: genId('rr-'),
          code: c.code,
          rewardType: c.rewardType,
          rewardValue: c.rewardValue,
          redeemedAt: Date.now(),
          redeemedBy: deviceId || clientIp(req),
        }
        data.redeemRecords.push(record)
        save()
        sendJson(res, 200, { ok: true, rewardType: c.rewardType, rewardValue: c.rewardValue, name: c.name })
      })
      .catch(() => sendJson(res, 400, { error: '请求体解析失败' }))
    return
  }

  // —— 兑换码：管理员管理 ——
  if (pathname === '/api/admin/redeem' && req.method === 'GET') {
    if (!isAdmin(req)) return sendJson(res, 401, { error: '未登录' })
    sendJson(res, 200, { codes: data.redeemCodes, records: data.redeemRecords })
    return
  }
  if (pathname === '/api/admin/redeem' && req.method === 'POST') {
    if (!isAdmin(req)) return sendJson(res, 401, { error: '未登录' })
    readBody(req)
      .then((body) => {
        const code = String(body.code || '').trim().toUpperCase()
        if (!code) return sendJson(res, 400, { error: '请输入兑换码' })
        if (data.redeemCodes.some((x) => x.code === code)) return sendJson(res, 409, { error: '该兑换码已存在' })
        const c = {
          id: genId('rc-'),
          code,
          name: String(body.name || '').trim().slice(0, 40) || code,
          rewardType: String(body.rewardType || 'coin').trim(),
          rewardValue: Number(body.rewardValue) || 100,
          status: 'active',
          maxUses: Math.max(1, Number(body.maxUses) || 1),
          usedCount: 0,
          createdAt: Date.now(),
          expiresAt: body.expiresAt ? Date.parse(body.expiresAt) || null : null,
        }
        data.redeemCodes.push(c)
        save()
        sendJson(res, 201, c)
      })
      .catch(() => sendJson(res, 400, { error: '请求体解析失败' }))
    return
  }
  if (pathname === '/api/admin/redeem/batch' && req.method === 'POST') {
    if (!isAdmin(req)) return sendJson(res, 401, { error: '未登录' })
    readBody(req)
      .then((body) => {
        const count = Math.min(50, Math.max(1, Number(body.count) || 1))
        const rewardType = String(body.rewardType || 'coin').trim()
        const rewardValue = Number(body.rewardValue) || 100
        const created = []
        for (let i = 0; i < count; i++) {
          let code = genCode(8)
          while (data.redeemCodes.some((x) => x.code === code)) code = genCode(8)
          const c = {
            id: genId('rc-'),
            code,
            name: String(body.name || 'BATCH').trim().slice(0, 40) || 'BATCH',
            rewardType,
            rewardValue,
            status: 'active',
            maxUses: 1,
            usedCount: 0,
            createdAt: Date.now(),
            expiresAt: null,
          }
          data.redeemCodes.push(c)
          created.push(c)
        }
        save()
        sendJson(res, 201, { created })
      })
      .catch(() => sendJson(res, 400, { error: '请求体解析失败' }))
    return
  }
  if (parts[0] === 'api' && parts[1] === 'admin' && parts[2] === 'redeem' && parts.length === 4 && req.method === 'DELETE') {
    if (!isAdmin(req)) return sendJson(res, 401, { error: '未登录' })
    data.redeemCodes = data.redeemCodes.filter((x) => x.id !== parts[3])
    save()
    sendJson(res, 200, { ok: true })
    return
  }
  if (parts[0] === 'api' && parts[1] === 'admin' && parts[2] === 'redeem' && parts[3] && parts[4] === 'toggle' && req.method === 'POST') {
    if (!isAdmin(req)) return sendJson(res, 401, { error: '未登录' })
    const c = data.redeemCodes.find((x) => x.id === parts[3])
    if (!c) return sendJson(res, 404, { error: '兑换码不存在' })
    c.status = c.status === 'active' ? 'disabled' : 'active'
    save()
    sendJson(res, 200, c)
    return
  }

  if (pathname.startsWith('/api')) {
    return sendJson(res, 404, { error: 'Not found' })
  }

  // 静态文件（前端构建产物，一体化部署时用）
  if (req.method === 'GET') {
    return serveStatic(req, res, pathname)
  }

  sendJson(res, 404, { error: 'Not found' })
})

server.listen(PORT, () => {
  console.log(`✅ 后端已启动: http://localhost:${PORT}`)
})
