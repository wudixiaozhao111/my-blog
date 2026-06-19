# 个人博客系统 / Personal Blog System

一个基于 **React + Express + SQLite** 的全栈个人博客系统，支持文章发布、Markdown 渲染、分类筛选、搜索、评论、用户认证等功能。

A full-stack personal blog system built with **React + Express + SQLite**, featuring article publishing, Markdown rendering, category filtering, search, comments, and user authentication.

---

## 功能特性 / Features

- 🖋️ **文章管理** — 发布、编辑、删除文章，支持 Markdown 格式写作
- 🔍 **搜索与筛选** — 关键词搜索 + 分类标签筛选
- 📄 **分页浏览** — 文章列表分页加载
- 💬 **评论系统** — 访客无需登录即可发表评论
- 🔐 **用户认证** — JWT Token 登录/注册，管理员权限控制
- 📊 **阅读统计** — 自动记录文章阅读量
- 🎨 **Markdown 渲染** — 文章内容实时渲染为富文本
- 🏷️ **标签系统** — 文章支持多标签分类

- 🖋️ **Article Management** — Create, edit, delete articles with Markdown support
- 🔍 **Search & Filter** — Keyword search + category-based filtering
- 📄 **Pagination** — Paginated article list loading
- 💬 **Comment System** — Visitors can comment without login
- 🔐 **User Authentication** — JWT Token login/register, admin role control
- 📊 **View Counter** — Automatic article view count tracking
- 🎨 **Markdown Rendering** — Real-time Markdown-to-HTML rendering
- 🏷️ **Tag System** — Multi-tag support for articles

---

## 技术栈 / Tech Stack

| 层级 / Layer | 技术 / Technology |
|:---|:---|
| **前端 / Frontend** | React 19, Vite, React Router DOM v7, React Markdown |
| **后端 / Backend** | Node.js, Express.js 4 |
| **数据库 / Database** | SQLite (better-sqlite3) |
| **认证 / Auth** | JWT (jsonwebtoken), Bcrypt.js |
| **构建 / Build** | Vite (前端), Node.js (后端) |

---

## 项目结构 / Project Structure

```
blog/
├── backend/                  # 后端 / Backend
│   ├── routes/
│   │   ├── auth.js           # 认证路由 / Auth routes
│   │   ├── posts.js          # 文章路由 / Post routes
│   │   └── comments.js       # 评论路由 / Comment routes
│   ├── database.js           # 数据库初始化 / Database init
│   ├── server.js             # 入口文件 / Entry point
│   └── package.json
│
└── frontend/                 # 前端 / Frontend
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx        # 导航栏 / Navbar
    │   │   ├── PostList.jsx      # 文章列表 / Article list
    │   │   ├── PostDetail.jsx    # 文章详情 / Article detail
    │   │   ├── Login.jsx         # 登录 / Login
    │   │   ├── Register.jsx      # 注册 / Register
    │   │   ├── AdminPanel.jsx    # 管理面板 / Admin panel
    │   │   └── PostForm.jsx      # 文章编辑 / Article editor
    │   ├── api.js            # API 封装 / API wrapper
    │   ├── App.jsx           # 根组件 / Root component
    │   └── main.jsx          # 应用入口 / App entry
    ├── vite.config.js
    └── package.json
```

---

## 环境要求 / Prerequisites

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0

---

## 快速开始 / Quick Start

### 1. 克隆项目 / Clone the project

```bash
git clone <your-repo-url>
cd blog
```

### 2. 安装后端依赖并启动 / Install backend dependencies & start

```bash
cd backend
npm install
npm run dev
```

后端将在 `http://localhost:3000` 启动。首次运行会自动创建数据库和默认管理员账号。

The backend will start at `http://localhost:3000`. The database and default admin account will be created automatically on first run.

### 3. 安装前端依赖并启动 / Install frontend dependencies & start

打开新的终端窗口 / Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

前端将在 `http://localhost:5173` 启动。

The frontend will start at `http://localhost:5173`.

### 4. 打开浏览器访问 / Open in browser

访问 **http://localhost:5173** 即可使用博客系统。

Visit **http://localhost:5173** to use the blog system.

---

## 默认管理员账号 / Default Admin Account

| 用户名 / Username | 密码 / Password |
|:---|:---|
| `admin` | `admin123` |

> ⚠️ 生产环境请务必修改默认密码 / Please change the default password in production.

---

## 构建生产版本 / Production Build

### 前端构建 / Frontend Build

```bash
cd frontend
npm run build
```

构建产物输出到 `frontend/dist/` 目录。

Build output goes to the `frontend/dist/` directory.

### 生产部署 / Production Deployment

```bash
cd backend
NODE_ENV=production npm start
```

可将 `frontend/dist/` 中的静态文件由后端托管，或使用 Nginx 反向代理。

You can serve the static files from `frontend/dist/` via the backend, or use Nginx as a reverse proxy.

---

## API 接口 / API Endpoints

### 认证 / Auth

| 方法 / Method | 路径 / Path | 说明 / Description |
|:---|:---|:---|
| POST | `/api/auth/register` | 注册 / Register |
| POST | `/api/auth/login` | 登录 / Login |
| GET | `/api/auth/me` | 获取当前用户 / Get current user |

### 文章 / Posts

| 方法 / Method | 路径 / Path | 说明 / Description |
|:---|:---|:---|
| GET | `/api/posts` | 获取文章列表 / Get post list |
| GET | `/api/posts/:id` | 获取文章详情 / Get post detail |
| POST | `/api/posts` | 创建文章 / Create post |
| PUT | `/api/posts/:id` | 更新文章 / Update post |
| DELETE | `/api/posts/:id` | 删除文章 / Delete post |
| GET | `/api/posts/categories` | 获取分类列表 / Get categories |

### 评论 / Comments

| 方法 / Method | 路径 / Path | 说明 / Description |
|:---|:---|:---|
| GET | `/api/comments/post/:postId` | 获取文章评论 / Get comments |
| POST | `/api/comments` | 发表评论 / Create comment |
| DELETE | `/api/comments/:id` | 删除评论 / Delete comment |

---

## 数据库表结构 / Database Schema

| 表 / Table | 说明 / Description |
|:---|:---|
| `users` | 用户表 / User accounts |
| `categories` | 分类表 / Categories |
| `posts` | 文章表 / Articles |
| `comments` | 评论表 / Comments |

数据库文件位于 `backend/blog.db`，首次启动自动创建。

The database file is located at `backend/blog.db` and is created automatically on first run.

---

## 常见问题 / FAQ

**Q: 端口被占用？**  
修改端口：`PORT=4000 npm run dev`（后端）或编辑 `vite.config.js` 中的 `server.port`（前端）。

**Q: Port already in use?**  
Change port: `PORT=4000 npm run dev` (backend) or edit `server.port` in `vite.config.js` (frontend).

**Q: better-sqlite3 编译失败？**  
确保安装了 C++ 编译工具：Linux 执行 `sudo apt install build-essential python3`，macOS 执行 `xcode-select --install`。

**Q: better-sqlite3 compilation failed?**  
Make sure C++ build tools are installed: `sudo apt install build-essential python3` on Linux, `xcode-select --install` on macOS.

**Q: npm install 速度慢？**  
配置国内镜像：`npm config set registry https://registry.npmmirror.com`

**Q: npm install is slow?**  
Use a mirror registry: `npm config set registry https://registry.npmmirror.com`

---

## License

MIT