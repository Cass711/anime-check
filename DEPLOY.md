# 部署到 Render + Supabase（正式公开，全免费）

本项目是「前后端一体化」：后端 Node 同时托管前端页面和 API。数据存到 Supabase（免费云端数据库），网站跑在 Render（免费）。只需两个免费账号 + 一个域名。

## 前置准备（3 个免费账号）

1. [GitHub](https://github.com) 账号
2. [Render](https://render.com) 账号（推荐用 GitHub 登录）
3. [Supabase](https://supabase.com) 账号（推荐用 GitHub 登录）

---

## 第一步：Supabase 建数据库（约 3 分钟）

1. Supabase 控制台 → **New Project**，随便起名（如 `anime-check`），设一个数据库密码（记下来），地区选 **Singapore（新加坡）**（离国内近）。
2. 进入项目 → 左侧 **SQL Editor** → **New query**。
3. 把下面这段粘进去，点 **Run**：

```sql
create table if not exists kv (
  key text primary key,
  value jsonb,
  updated_at timestamptz default now()
);
```

4. 左侧 **Project Settings → API**，记下两个值：
   - **Project URL**（形如 `https://xxxx.supabase.co`）
   - **service_role secret**（很长的一串，点眼睛图标显示）

这两个就是后面要填到 Render 的 `SUPABASE_URL` 和 `SUPABASE_SERVICE_KEY`。

---

## 第二步：把代码推到 GitHub（约 2 分钟）

1. GitHub → **New repository**，起名 `anime-check`，选 **Private**，创建。
2. 本地进入 `fun-site` 目录，执行：

```bash
git init
git add .
git commit -m "404 human not found"
git branch -M main
git remote add origin https://github.com/你的用户名/anime-check.git
git push -u origin main
```

> 不会命令行的话：GitHub 网页 → 仓库里 **Add file → Upload files**，把 `fun-site` 里的文件（**除了** `node_modules`、`dist`、`server/data.json`）全部拖上去。

---

## 第三步：Render 部署（约 5 分钟）

**方式 A（推荐，Blueprint 一键部署）**

1. Render 控制台 → **New → Blueprint**。
2. 选择 `anime-check` 仓库，Render 自动读取 `render.yaml`。
3. 会让你填两个环境变量（`sync: false` 的）：
   - `SUPABASE_URL` = 第一步记下的 Project URL
   - `SUPABASE_SERVICE_KEY` = 第一步记下的 service_role secret
4. 点 **Apply**，等 3-6 分钟构建（音乐文件较大，构建会久一点）。

**方式 B（手动新建）**

1. Render → **New → Web Service**，连接 GitHub 选仓库。
2. Runtime 选 **Docker**，Instance Type 选 **Free**。
3. **Environment** 加两个变量：`SUPABASE_URL`、`SUPABASE_SERVICE_KEY`。
4. 点 **Create Web Service**。

完成后拿到 `https://anime-mental-check.onrender.com` 就是公开地址。

---

## 第四步：绑定域名 zxy711.xyz（可选，约 3 分钟）

1. Render 控制台 → 你的服务 → **Settings → Custom Domains → Add Custom Domain**。
2. 填 `zxy711.xyz`（或 `www.zxy711.xyz`），Render 会给你一条 CNAME 记录。
3. 去你买域名的平台（阿里云等）的 DNS 解析里，加这条 CNAME 记录。
4. 等几分钟生效，就能用 `zxy711.xyz` 访问。

---

## 部署后必做

1. **改管理员密码**：公开后，打开你的域名，页面底部「ADMIN」入口，登录后立即把初始密码改成自己的强密码（至少 8 位，含大小写和数字）。
2. **验证数据持久化**：发一条留言，等几分钟（免费版休眠）再刷新，留言还在就说明 Supabase 存住了。

---

## 注意事项

1. **免费版会休眠**：Render 免费 Web Service 15 分钟无访问会休眠，下次访问等约 30-60 秒冷启动。不想休眠需付费（$7/月起）。
2. **音乐文件**：12 首钢琴曲约 58 MB，已经打包进镜像，无需额外配置。
3. **改代码更新**：本地改完重新 `git push`，Render 会自动重新构建部署。
4. **数据都在 Supabase**：网站重启、重新部署都不会丢数据。
