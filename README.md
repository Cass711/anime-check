# 留言 & 测试（娱乐向小站）

一个 vibecoding 出来的娱乐小站：留言板 + 趣味心理测试，本地即可体验多人实时联机。

## 功能

- 💬 **留言板**：填昵称即可留言，所有人实时可见（SSE 推送），数据持久化到 `server/data.json`。
- 🔮 **趣味测试**：6 道题测出你的「隐藏小动物」，结果实时统计（共多少人测过、各种结果占比）。

## 怎么跑

需要 Node.js 18+。

```bash
pnpm install
pnpm dev
```

- 前端：http://localhost:5173
- 后端：http://localhost:3001

**看多人实时效果**：开两个浏览器窗口（或普通+无痕）同时打开前端地址，在一个窗口发留言，另一个窗口会实时多出来一条。

## 目录

```
fun-site/
├── server/index.js   # 原生 Node 后端（留言 + 统计 + SSE），零依赖
├── src/
│   ├── App.jsx        # Tab 切换
│   ├── api.js         # 数据访问层（之后可换成线上后端）
│   ├── quizData.js    # 测试题库
│   └── components/
│       ├── MessageBoard.jsx
│       └── Quiz.jsx
```

## 以后要公开部署

本地跑通后，可以把 `server` 部署到 Railway / Render / Fly.io（一个常驻进程），前端 `vite build` 后丢到 Vercel / Netlify，把前端的 `VITE_API` 指到后端地址即可；或者把后端换成 Supabase。
