# 拥抱日出 · 个人主页部署指南

本文档介绍如何将个人主页部署到 Vercel（推荐）或其他平台。

---

## 📋 部署前检查清单

- [ ] 代码已推送到 GitHub
- [ ] 拥有 Vercel 账号（用 GitHub 登录即可，免费）
- [ ] 拥有自定义域名（如 `ybrc.top`，可选）

---

## 🚀 方案一：Vercel 部署（推荐，5 分钟搞定）

### 第 1 步：代码推送到 GitHub

```bash
# 在项目根目录执行
git init
git add .
git commit -m "拥抱日出个人主页"
git branch -M main

# 在 GitHub 创建一个新仓库（比如 ybrc-home），然后：
git remote add origin https://github.com/你的用户名/ybrc-home.git
git push -u origin main
```

### 第 2 步：在 Vercel 导入项目

1. 打开 https://vercel.com
2. 点击 **"Sign Up"** → 选择 **"Hobby"**（免费个人版）
3. 用 **GitHub 账号**登录并授权
4. 进入 Dashboard，点击 **"Add New..."** → **"Project"**
5. 点击 **"Import"** 你的 `ybrc-home` 仓库

### 第 3 步：配置（默认即可）

Vercel 会自动识别 Next.js 项目，**全部保持默认**：

| 配置项 | 值 |
|--------|-----|
| Framework Preset | Next.js (自动识别) |
| Build Command | `next build` (自动) |
| Output Directory | `.next` (自动) |
| Install Command | `bun install` 或自动 |

> 项目已包含 `vercel.json` 配置文件，无需手动设置。

直接点击 **"Deploy"** 按钮。

### 第 4 步：等待构建

- 构建时间约 **1-2 分钟**
- 完成后会得到一个预览域名，如 `ybrc-home-xxx.vercel.app`
- 此时已经可以访问了！

### 第 5 步：绑定自定义域名（可选）

1. 进入项目 → **Settings → Domains**
2. 输入你的域名（如 `www.ybrc.top`）→ 点 **"Add"**
3. Vercel 会显示需要配置的 DNS 记录，通常是：

   ```
   类型:  CNAME
   主机:  www
   值:    cname.vercel-dns.com
   ```

4. 去你买域名的服务商（阿里云/腾讯云/Cloudflare 等）添加这条 DNS 记录
5. 回到 Vercel 等待验证（几分钟到几小时）
6. HTTPS 证书会自动配置完成 ✅

### 第 6 步：设置区域（可选，优化国内访问）

项目 `vercel.json` 已配置区域为 `hkg1`（香港），相对国内访问更友好。如需调整可修改该文件。

---

## 🔄 自动部署机制

部署完成后，**以后每次推送代码到 GitHub main 分支，Vercel 会自动重新部署**：

```bash
# 改完代码后
git add .
git commit -m "更新内容"
git push
# Vercel 自动触发部署，1-2 分钟后生效
```

还可以在 Vercel 后台开启 **Preview Deployments**，每个分支/PR 都有独立预览链接。

---

## 🌐 方案二：部署到自己的服务器

如果你有服务器（如跑 BySide 的那台），也可以自己部署：

### 用 PM2 守护进程

```bash
# 1. 服务器拉代码
git clone https://github.com/你的用户名/ybrc-home.git
cd ybrc-home

# 2. 安装依赖并构建
bun install
bun run build

# 3. 用 PM2 运行（注意改端口，避免和博客冲突）
npm install -g pm2
PORT=3001 pm2 start "bun .next/standalone/server.js" --name ybrc-home
pm2 save
pm2 startup  # 开机自启
```

### Nginx 反向代理

```nginx
# /etc/nginx/conf.d/ybrc.top.conf
server {
    listen 80;
    server_name www.ybrc.top;

    location / {
        proxy_pass http://127.0.0.1:3001;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

### 申请 HTTPS

```bash
sudo certbot --nginx -d www.ybrc.top
```

---

## ⚙️ 环境变量说明

本项目**无需任何环境变量**即可运行：

- ✅ 文章抓取：直接 fetch 博客 RSS（无需 key）
- ✅ 友链抓取：用 z-ai-web-dev-sdk（内置 key，Vercel 环境也支持）
- ✅ 数据库：本项目未使用数据库，Prisma 已做降级处理

> 如未来需要数据库，可在 Vercel 项目 Settings → Environment Variables 添加 `DATABASE_URL`。

---

## 🛠️ 常见问题

### Q: 构建失败怎么办？
A: 检查 Vercel 的 Build Logs。常见原因：
- 依赖未安装：确认 `package.json` 完整
- TypeScript 错误：本项目 `next.config.ts` 已设置 `ignoreBuildErrors: true`

### Q: 部署后文章/友链抓不到？
A: 检查：
- 博客 `ybrc.byside.top` 是否可访问
- Vercel 函数日志（Functions → Logs）
- API 有 10/30 分钟缓存，可等一会或重新部署

### Q: 国内访问慢？
A: 方案：
- `vercel.json` 已设置香港区域（`hkg1`）
- 可考虑套 Cloudflare CDN
- 或用方案二部署到国内服务器

### Q: 自定义域名 HTTPS 不生效？
A: 等待 DNS 生效（最长 24 小时，通常几分钟），Vercel 会自动签发证书。

### Q: 怎么回滚到旧版本？
A: Vercel 后台 → Deployments → 找到旧版本 → 点 "..." → "Promote to Production"

---

## 📞 技术支持

- Vercel 文档：https://vercel.com/docs
- Next.js 部署文档：https://nextjs.org/docs/app/building-your-application/deploying

---

**祝部署顺利！🎉**
