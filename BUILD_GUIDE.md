# 个人博客系统 —— 超详细构建教程 / Personal Blog System —— Ultra-Detailed Build Guide

---

## 目录 / Table of Contents

- [1. 项目概述 / Project Overview](#1-项目概述--project-overview)
- [2. 技术架构 / Technical Architecture](#2-技术架构--technical-architecture)
- [3. 环境要求 / Environment Requirements](#3-环境要求--environment-requirements)
- [4. 项目结构详解 / Detailed Project Structure](#4-项目结构详解--detailed-project-structure)
- [5. 环境准备 / Environment Setup](#5-环境准备--environment-setup)
  - [5.1 安装 Node.js / Installing Node.js](#51-安装-nodejs--installing-nodejs)
  - [5.2 验证安装 / Verifying Installation](#52-验证安装--verifying-installation)
- [6. 后端构建与运行 / Backend Build & Run](#6-后端构建与运行--backend-build--run)
  - [6.1 安装后端依赖 / Installing Backend Dependencies](#61-安装后端依赖--installing-backend-dependencies)
  - [6.2 后端项目文件详解 / Backend File Details](#62-后端项目文件详解--backend-file-details)
  - [6.3 数据库初始化详解 / Database Initialization Details](#63-数据库初始化详解--database-initialization-details)
  - [6.4 API 路由详解 / API Route Details](#64-api-路由详解--api-route-details)
  - [6.5 启动后端服务 / Starting Backend Server](#65-启动后端服务--starting-backend-server)
  - [6.6 验证后端 / Verifying Backend](#66-验证后端--verifying-backend)
- [7. 前端构建与运行 / Frontend Build & Run](#7-前端构建与运行--frontend-build--run)
  - [7.1 安装前端依赖 / Installing Frontend Dependencies](#71-安装前端依赖--installing-frontend-dependencies)
  - [7.2 前端项目文件详解 / Frontend File Details](#72-前端项目文件详解--frontend-file-details)
  - [7.3 Vite 配置详解 / Vite Configuration Details](#73-vite-配置详解--vite-configuration-details)
  - [7.4 启动前端开发服务器 / Starting Frontend Dev Server](#74-启动前端开发服务器--starting-frontend-dev-server)
  - [7.5 前端生产构建 / Frontend Production Build](#75-前端生产构建--frontend-production-build)
- [8. 完整使用指南 / Complete Usage Guide](#8-完整使用指南--complete-usage-guide)
- [9. 常见问题排查 / Troubleshooting](#9-常见问题排查--troubleshooting)
- [10. 生产环境部署 / Production Deployment](#10-生产环境部署--production-deployment)

---

## 1. 项目概述 / Project Overview

**中文：**
这是一个功能完整的个人博客系统，采用前后端分离架构。前端使用 React 19 + Vite 构建，后端使用 Express.js + SQLite 数据库。系统支持文章发布与管理、Markdown 渲染、分类筛选、搜索、评论系统、用户认证（JWT）等功能。

**English:**
This is a fully-featured personal blog system with a separated frontend and backend architecture. The frontend is built with React 19 + Vite, and the backend uses Express.js + SQLite database. The system supports article publishing and management, Markdown rendering, category filtering, search, comment system, and user authentication (JWT).

---

## 2. 技术架构 / Technical Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Browser (浏览器)                        │
│                   http://localhost:5173                       │
└─────────────────────┬───────────────────────────────────────┘
                      │
                      │  HTTP Request
                      │
┌─────────────────────▼───────────────────────────────────────┐
│               Frontend (前端) — React 19 + Vite               │
│                                                              │
│  • React Router DOM v7 — 客户端路由 (Client-side routing)      │
│  • React Markdown — Markdown 渲染 (Markdown rendering)        │
│  • Vite Proxy — 开发代理 /api → localhost:3000                │
│  • localStorage — Token & User 持久化存储                     │
└─────────────────────┬───────────────────────────────────────┘
                      │
                      │  /api/* (Proxy in dev mode)
                      │
┌─────────────────────▼───────────────────────────────────────┐
│               Backend (后端) — Express.js + Node.js            │
│                    http://localhost:3000                       │
│                                                              │
│  • Express.js — Web 框架 (Web framework)                      │
│  • CORS — 跨域支持 (Cross-Origin Resource Sharing)             │
│  • JWT (jsonwebtoken) — Token 认证 (Token authentication)      │
│  • Bcrypt.js — 密码哈希 (Password hashing)                    │
│  • better-sqlite3 — SQLite 数据库驱动 (Database driver)        │
│                                                              │
│  API Routes:                                                 │
│  • /api/auth  — 认证模块 (Authentication)                     │
│  • /api/posts — 文章模块 (Articles)                           │
│  • /api/comments — 评论模块 (Comments)                        │
│  • /api/health — 健康检查 (Health check)                      │
└─────────────────────┬───────────────────────────────────────┘
                      │
                      │  SQL Queries
                      │
┌─────────────────────▼───────────────────────────────────────┐
│              SQLite Database (blog.db)                        │
│                                                              │
│  Tables:                                                     │
│  • users      — 用户表 (User accounts)                        │
│  • categories — 分类表 (Categories)                           │
│  • posts      — 文章表 (Articles)                             │
│  • comments   — 评论表 (Comments)                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 3. 环境要求 / Environment Requirements

| 软件 / Software | 最低版本 / Minimum Version | 说明 / Description |
|:---|:---|:---|
| **Node.js** | v18.0.0+ | JavaScript 运行时环境 |
| **npm** | v9.0.0+ | Node.js 包管理器（随 Node.js 安装） |
| **操作系统** | Windows 10+ / macOS 12+ / Linux (Ubuntu 20.04+) | 任何支持 Node.js 的系统均可 |
| **磁盘空间** | ~500 MB | 包含 Node.js、依赖与项目代码 |
| **内存** | 512 MB+ | 推荐 1 GB 以上 |

> **注意 / Note:** 本项目使用 `better-sqlite3`（v11.6.0），这是一个原生 C++ 模块，需要系统中安装有 C++ 编译工具链（Python、C++ 编译器）。Node.js 安装包通常已包含所需工具，但 Linux 系统可能需要额外安装 `build-essential`。

---

## 4. 项目结构详解 / Detailed Project Structure

```
/workspace/
│
├── backend/                         # 后端项目目录 / Backend project directory
│   ├── package.json                 # 后端依赖配置 / Backend dependency config
│   ├── package-lock.json            # 依赖锁定文件 / Dependency lock file (npm install 后生成)
│   ├── server.js                    # 后端入口文件 / Backend entry point
│   ├── database.js                  # 数据库初始化与连接 / Database init & connection
│   ├── blog.db                      # SQLite 数据库文件 / SQLite database file (首次运行后生成)
│   └── routes/                      # 路由目录 / Routes directory
│       ├── auth.js                  # 认证路由 (注册/登录/获取用户) / Auth routes
│       ├── posts.js                 # 文章路由 (CRUD + 搜索/分类) / Post routes
│       └── comments.js              # 评论路由 (获取/创建/删除) / Comment routes
│
└── frontend/                        # 前端项目目录 / Frontend project directory
    ├── package.json                 # 前端依赖配置 / Frontend dependency config
    ├── package-lock.json            # 依赖锁定文件 / Dependency lock file (npm install 后生成)
    ├── index.html                   # HTML 入口 / HTML entry point
    ├── vite.config.js               # Vite 构建配置 / Vite build config
    ├── public/                      # 静态资源目录 / Static assets directory
    └── src/                         # 源码目录 / Source code directory
        ├── main.jsx                 # React 应用入口 / React app entry point
        ├── App.jsx                  # 根组件 (路由配置) / Root component (route config)
        ├── App.css                  # 全局样式 / Global styles
        ├── api.js                   # API 请求封装 / API request wrapper
        └── components/              # 组件目录 / Components directory
            ├── Navbar.jsx           # 导航栏组件 / Navigation bar
            ├── PostList.jsx         # 文章列表页 (首页) / Post list page (home)
            ├── PostDetail.jsx       # 文章详情页 (含评论) / Post detail page (with comments)
            ├── Login.jsx            # 登录页 / Login page
            ├── Register.jsx         # 注册页 / Register page
            ├── AdminPanel.jsx       # 管理面板 / Admin panel
            └── PostForm.jsx         # 文章编辑表单 / Post editor form
```

---

## 5. 环境准备 / Environment Setup

### 5.1 安装 Node.js / Installing Node.js

<details>
<summary><b>Windows 系统 / Windows System</b></summary>

1. 打开浏览器，访问 Node.js 官方网站：**https://nodejs.org**
2. 选择 **LTS 版本**（长期支持版本，推荐 v20.x 或 v22.x），点击下载 Windows Installer（.msi 文件）
3. 下载完成后，双击 `.msi` 文件启动安装程序
4. 点击 **Next**，接受许可协议
5. 保持默认安装路径（通常为 `C:\Program Files\nodejs\`），点击 **Next**
6. 确保勾选 **"Add to PATH"**（自动添加到系统环境变量），点击 **Next**
7. 点击 **Install** 开始安装
8. 安装完成后，点击 **Finish**
9. 打开 **命令提示符（CMD）** 或 **PowerShell**，验证安装（见 5.2）

</details>

<details>
<summary><b>macOS 系统 / macOS System</b></summary>

**方法一：使用官方安装包（推荐）**

1. 打开浏览器，访问 **https://nodejs.org**
2. 选择 **LTS 版本**，下载 `.pkg` 安装包
3. 双击 `.pkg` 文件，按照安装向导完成安装
4. 打开 **终端（Terminal）**，验证安装（见 5.2）

**方法二：使用 Homebrew**

```bash
# 如果尚未安装 Homebrew，先安装 Homebrew
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# 安装 Node.js
brew install node@20
```

</details>

<details>
<summary><b>Linux 系统 (Ubuntu/Debian) / Linux System (Ubuntu/Debian)</b></summary>

```bash
# 步骤 1：更新系统包列表
sudo apt update

# 步骤 2：安装 curl（如果尚未安装）
sudo apt install -y curl

# 步骤 3：使用 NodeSource 官方源安装 Node.js 20.x
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# 步骤 4：安装构建工具（编译原生模块时需要，如 better-sqlite3）
sudo apt install -y build-essential python3
```

</details>

<details>
<summary><b>Linux 系统 (CentOS/RHEL/Fedora) / Linux System (CentOS/RHEL/Fedora)</b></summary>

```bash
# 使用 NodeSource 官方源安装 Node.js 20.x
curl -fsSL https://rpm.nodesource.com/setup_20.x | sudo bash -
sudo yum install -y nodejs

# 安装构建工具
sudo yum groupinstall -y 'Development Tools'
sudo yum install -y python3
```

</details>

### 5.2 验证安装 / Verifying Installation

打开终端（命令提示符 / Terminal / PowerShell），依次执行以下命令进行验证：

```bash
# 检查 Node.js 版本（应显示 v18.0.0 或更高版本）
node --version
# 预期输出示例: v20.11.0

# 检查 npm 版本（应显示 v9.0.0 或更高版本）
npm --version
# 预期输出示例: 10.2.4

# 检查 Node.js 安装路径
which node        # Linux/macOS
where node        # Windows
```

> **如果 `node --version` 未显示版本号或报错 "command not found"：**
> - Windows：尝试重新打开命令提示符，或手动将 Node.js 安装目录添加到系统 PATH 环境变量
> - macOS/Linux：尝试重新打开终端，或执行 `source ~/.bashrc` / `source ~/.zshrc`

---

## 6. 后端构建与运行 / Backend Build & Run

### 6.1 安装后端依赖 / Installing Backend Dependencies

```bash
# 步骤 1：进入后端项目目录
cd /workspace/backend

# 步骤 2：安装依赖包
# （此命令会读取 package.json 中的 dependencies，下载并安装所有依赖到 node_modules/ 目录）
npm install
```

**npm install 执行过程详解 / What happens during npm install:**

1. npm 读取 `package.json` 文件中的 `dependencies` 字段
2. 解析每个依赖的版本号（如 `^4.21.0` 表示兼容 4.21.0 的最新版本）
3. 从 npm 官方仓库（registry.npmjs.org）下载每个包的压缩文件
4. 解压并放到 `node_modules/` 目录
5. 对于 `better-sqlite3` 这类原生 C++ 模块，会自动执行 `node-gyp rebuild` 编译原生代码
6. 生成 `package-lock.json` 文件，锁定精确版本
7. 完成后，控制台会显示类似 `added 150 packages in 10s` 的信息

**安装的依赖包及版本说明 / Installed dependencies and versions:**

| 包名 / Package | 版本 / Version | 用途 / Purpose |
|:---|:---|:---|
| `express` | ^4.21.0 | Web 框架，处理 HTTP 请求与路由 |
| `cors` | ^2.8.5 | 跨域资源共享中间件，允许前端不同端口访问后端 |
| `bcryptjs` | ^2.4.3 | 纯 JavaScript 实现的密码哈希算法，用于安全存储密码 |
| `better-sqlite3` | ^11.6.0 | 高性能同步 SQLite3 数据库驱动 |
| `jsonwebtoken` | ^9.0.2 | JWT (JSON Web Token) 生成与验证，用于用户认证 |

### 6.2 后端项目文件详解 / Backend File Details

#### 6.2.1 `server.js` — 后端入口文件

```javascript
const express = require('express');
const cors = require('cors');
const { initDB } = require('./database');
const authRoutes = require('./routes/auth');
const postRoutes = require('./routes/posts');
const commentRoutes = require('./routes/comments');

const app = express();
const PORT = process.env.PORT || 3000;

// 初始化数据库（创建表、插入默认数据）
initDB();

// 中间件
app.use(cors());           // 启用 CORS，允许跨域请求
app.use(express.json());   // 解析 JSON 请求体

// 路由挂载
app.use('/api/auth', authRoutes);         // 认证相关路由
app.use('/api/posts', postRoutes);         // 文章相关路由
app.use('/api/comments', commentRoutes);   // 评论相关路由

// 健康检查端点
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// 启动 HTTP 服务器
app.listen(PORT, () => {
  console.log(`博客后端服务已启动: http://localhost:${PORT}`);
});
```

**关键点说明 / Key Points:**
- `process.env.PORT || 3000`：优先使用环境变量 PORT，未设置时默认 3000
- `cors()`：默认允许所有来源的跨域请求，开发环境适用
- `express.json()`：自动将请求体中的 JSON 字符串解析为 JavaScript 对象
- `initDB()`：在模块加载时同步执行数据库初始化

#### 6.2.2 `database.js` — 数据库初始化

```javascript
const Database = require('better-sqlite3');
const path = require('path');

// 数据库文件路径：backend/blog.db
const dbPath = path.join(__dirname, 'blog.db');
const db = new Database(dbPath);

// 启用 WAL 模式（Write-Ahead Logging），提升并发读写性能
db.pragma('journal_mode = WAL');
// 启用外键约束
db.pragma('foreign_keys = ON');

function initDB() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      role TEXT DEFAULT 'user',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT UNIQUE NOT NULL
    );

    CREATE TABLE IF NOT EXISTS posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      summary TEXT DEFAULT '',
      category_id INTEGER DEFAULT NULL,
      tags TEXT DEFAULT '',
      view_count INTEGER DEFAULT 0,
      author_id INTEGER NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (author_id) REFERENCES users(id),
      FOREIGN KEY (category_id) REFERENCES categories(id)
    );

    CREATE TABLE IF NOT EXISTS comments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      post_id INTEGER NOT NULL,
      author_name TEXT NOT NULL,
      content TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE
    );
  `);

  // 插入默认分类
  const cats = ['技术', '生活', '随笔', '前端', '后端'];
  const insert = db.prepare('INSERT OR IGNORE INTO categories (name) VALUES (?)');
  for (const c of cats) insert.run(c);

  // 创建默认管理员账号（首次运行时）
  const bcrypt = require('bcryptjs');
  const existing = db.prepare('SELECT id FROM users WHERE username = ?').get('admin');
  if (!existing) {
    const hash = bcrypt.hashSync('admin123', 10);
    db.prepare('INSERT INTO users (username, password, role) VALUES (?, ?, ?)').run('admin', hash, 'admin');
    console.log('默认管理员已创建: admin / admin123');
  }
}

module.exports = { db, initDB };
```

**数据库表结构详解 / Database Table Schema Details:**

<details>
<summary><b>users 表 / Users Table</b></summary>

| 字段 / Field | 类型 / Type | 约束 / Constraints | 说明 / Description |
|:---|:---|:---|:---|
| `id` | INTEGER | PRIMARY KEY, AUTOINCREMENT | 用户唯一 ID |
| `username` | TEXT | UNIQUE, NOT NULL | 用户名，全局唯一 |
| `password` | TEXT | NOT NULL | Bcrypt 哈希后的密码，不可逆 |
| `role` | TEXT | DEFAULT 'user' | 角色：'user'（普通用户）或 'admin'（管理员） |
| `created_at` | DATETIME | DEFAULT CURRENT_TIMESTAMP | 账号创建时间 |

</details>

<details>
<summary><b>categories 表 / Categories Table</b></summary>

| 字段 / Field | 类型 / Type | 约束 / Constraints | 说明 / Description |
|:---|:---|:---|:---|
| `id` | INTEGER | PRIMARY KEY, AUTOINCREMENT | 分类 ID |
| `name` | TEXT | UNIQUE, NOT NULL | 分类名称（如：技术、生活） |

**默认分类 / Default Categories:** 技术、生活、随笔、前端、后端

</details>

<details>
<summary><b>posts 表 / Posts Table</b></summary>

| 字段 / Field | 类型 / Type | 约束 / Constraints | 说明 / Description |
|:---|:---|:---|:---|
| `id` | INTEGER | PRIMARY KEY, AUTOINCREMENT | 文章 ID |
| `title` | TEXT | NOT NULL | 文章标题 |
| `content` | TEXT | NOT NULL | 文章内容（支持 Markdown 格式） |
| `summary` | TEXT | DEFAULT '' | 文章摘要 |
| `category_id` | INTEGER | DEFAULT NULL, FK → categories(id) | 所属分类 |
| `tags` | TEXT | DEFAULT '' | 标签（逗号分隔的字符串） |
| `view_count` | INTEGER | DEFAULT 0 | 阅读次数 |
| `author_id` | INTEGER | NOT NULL, FK → users(id) | 作者 ID |
| `created_at` | DATETIME | DEFAULT CURRENT_TIMESTAMP | 创建时间 |
| `updated_at` | DATETIME | DEFAULT CURRENT_TIMESTAMP | 最后更新时间 |

</details>

<details>
<summary><b>comments 表 / Comments Table</b></summary>

| 字段 / Field | 类型 / Type | 约束 / Constraints | 说明 / Description |
|:---|:---|:---|:---|
| `id` | INTEGER | PRIMARY KEY, AUTOINCREMENT | 评论 ID |
| `post_id` | INTEGER | NOT NULL, FK → posts(id) ON DELETE CASCADE | 所属文章 ID |
| `author_name` | TEXT | NOT NULL | 评论者昵称 |
| `content` | TEXT | NOT NULL | 评论内容 |
| `created_at` | DATETIME | DEFAULT CURRENT_TIMESTAMP | 评论时间 |

> **ON DELETE CASCADE**：当文章被删除时，该文章下的所有评论也会自动删除。

</details>

### 6.3 数据库初始化详解 / Database Initialization Details

**首次启动时自动执行的操作：**

1. **创建表结构**：使用 `CREATE TABLE IF NOT EXISTS` 语句，如果表已存在则跳过，保证幂等性
2. **插入默认分类**：插入 5 个默认分类（技术、生活、随笔、前端、后端），使用 `INSERT OR IGNORE` 保证重复执行不会报错
3. **创建默认管理员**：
   - 检查是否存在用户名为 `admin` 的用户
   - 如果不存在，使用 Bcrypt 算法对密码 `admin123` 进行哈希处理（盐值轮数 = 10）
   - 将哈希后的密码和角色 `admin` 插入数据库
   - 控制台输出提示信息

**WAL 模式说明 / What is WAL mode?**
WAL（Write-Ahead Logging）是 SQLite 的一种日志模式。与默认的 DELETE 模式相比，WAL 模式允许读操作和写操作同时进行，显著提升并发性能。对于博客系统这种"读多写少"的场景非常合适。

### 6.4 API 路由详解 / API Route Details

#### 6.4.1 认证模块 — `/api/auth` (auth.js)

| 方法 / Method | 路径 / Path | 认证 / Auth | 功能 / Function |
|:---|:---|:---|:---|
| `POST` | `/api/auth/register` | 无需 | 用户注册。Body: `{ username, password }` |
| `POST` | `/api/auth/login` | 无需 | 用户登录。Body: `{ username, password }`。返回 JWT Token |
| `GET` | `/api/auth/me` | 需要 | 获取当前登录用户信息。Header: `Authorization: Bearer <token>` |

**JWT Token 详解：**
- 签发算法：HS256（HMAC with SHA-256）
- 密钥：环境变量 `JWT_SECRET`，默认值 `blog-secret-key-2024`
- 过期时间：7 天（`expiresIn: '7d'`）
- Payload 内容：`{ id, username, role }`
- 存储方式：前端存入 `localStorage`，每次请求通过 `Authorization` 请求头携带

**密码安全：**
- 使用 Bcrypt.js 进行哈希，盐值轮数 = 10
- 密码从不以明文存储，登录时通过 `bcrypt.compareSync()` 比对哈希值

#### 6.4.2 文章模块 — `/api/posts` (posts.js)

| 方法 / Method | 路径 / Path | 认证 / Auth | 功能 / Function |
|:---|:---|:---|:---|
| `GET` | `/api/posts` | 无需 | 获取文章列表（支持分页、搜索、分类筛选） |
| `GET` | `/api/posts/categories` | 无需 | 获取所有分类列表 |
| `GET` | `/api/posts/:id` | 无需 | 获取单篇文章详情（自动增加阅读量） |
| `POST` | `/api/posts` | 需要 | 创建新文章。Body: `{ title, content, summary?, category_id?, tags? }` |
| `PUT` | `/api/posts/:id` | 需要 | 更新文章。Body: `{ title?, content?, summary?, category_id?, tags? }` |
| `DELETE` | `/api/posts/:id` | 需要 | 删除文章（级联删除相关评论） |

**获取文章列表查询参数：**

| 参数 / Param | 类型 / Type | 默认值 / Default | 说明 / Description |
|:---|:---|:---|:---|
| `page` | number | 1 | 当前页码（从 1 开始） |
| `limit` | number | 10 | 每页显示数量 |
| `search` | string | '' | 搜索关键词（模糊匹配标题、内容、标签） |
| `category` | string | '' | 分类 ID 筛选 |

**返回格式 / Response format:**
```json
{
  "posts": [
    {
      "id": 1,
      "title": "文章标题",
      "summary": "文章摘要",
      "tags": "React,JavaScript",
      "category_id": 1,
      "category_name": "技术",
      "view_count": 42,
      "author": "admin",
      "created_at": "2026-01-01 00:00:00",
      "updated_at": "2026-01-01 00:00:00"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "totalPages": 3
  }
}
```

#### 6.4.3 评论模块 — `/api/comments` (comments.js)

| 方法 / Method | 路径 / Path | 认证 / Auth | 功能 / Function |
|:---|:---|:---|:---|
| `GET` | `/api/comments/post/:postId` | 无需 | 获取某篇文章的所有评论 |
| `POST` | `/api/comments` | 无需 | 发表评论（无需登录）。Body: `{ post_id, author_name, content }` |
| `DELETE` | `/api/comments/:id` | 需要 | 删除评论 |

### 6.5 启动后端服务 / Starting Backend Server

```bash
# 确保当前目录在 /workspace/backend
cd /workspace/backend

# 方式一：使用 npm run dev（开发模式，与 npm start 相同）
npm run dev

# 方式二：直接使用 node 运行
node server.js

# 方式三：使用 npm start（生产模式）
npm start
```

**启动成功后的控制台输出：**
```
默认管理员已创建: admin / admin123
博客后端服务已启动: http://localhost:3000
```

> **注意 / Note:**
> - 首次运行时，控制台会显示 "默认管理员已创建: admin / admin123"（仅首次运行）
> - 第二次及以后运行不会再显示管理员创建信息，因为数据库文件已存在
> - 后端服务默认监听 `0.0.0.0:3000`，即在所有网络接口上可访问
> - 如需更改端口，设置环境变量：`PORT=8080 node server.js`，或在 Linux/macOS 下使用 `PORT=8080 npm run dev`

### 6.6 验证后端 / Verifying Backend

**方法一：浏览器访问**

打开浏览器，访问以下地址，检查是否返回 JSON 数据：

```
http://localhost:3000/api/health
```

预期返回：`{"status":"ok"}`

```
http://localhost:3000/api/posts
```

预期返回：`{"posts":[],"pagination":{"page":1,"limit":10,"total":0,"totalPages":0}}`

```
http://localhost:3000/api/posts/categories
```

预期返回：`{"categories":[{"id":1,"name":"技术"},{"id":2,"name":"生活"},{"id":3,"name":"随笔"},{"id":4,"name":"前端"},{"id":5,"name":"后端"}]}`

**方法二：使用 curl 命令**

```bash
# 健康检查
curl http://localhost:3000/api/health

# 获取文章列表
curl http://localhost:3000/api/posts

# 获取分类列表
curl http://localhost:3000/api/posts/categories

# 测试登录
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'

# 预期返回类似：
# {"token":"eyJhbGciOiJIUzI1NiIs...","user":{"id":1,"username":"admin","role":"admin"}}
```

---

## 7. 前端构建与运行 / Frontend Build & Run

### 7.1 安装前端依赖 / Installing Frontend Dependencies

```bash
# 步骤 1：进入前端项目目录
cd /workspace/frontend

# 步骤 2：安装依赖包
npm install
```

**安装的依赖包及版本说明 / Installed dependencies and versions:**

**生产依赖 / Production Dependencies (dependencies):**

| 包名 / Package | 版本 / Version | 用途 / Purpose |
|:---|:---|:---|
| `react` | ^19.2.6 | React 核心库，用于构建 UI 组件 |
| `react-dom` | ^19.2.6 | React 的 DOM 渲染器，将 React 组件渲染到浏览器 |
| `react-router-dom` | ^7.18.0 | React 路由库，实现客户端页面路由 |
| `react-markdown` | ^10.1.0 | 将 Markdown 文本渲染为 React 组件 |

**开发依赖 / Development Dependencies (devDependencies):**

| 包名 / Package | 版本 / Version | 用途 / Purpose |
|:---|:---|:---|
| `vite` | ^8.0.12 | 下一代前端构建工具，提供极速的 HMR 和构建 |
| `@vitejs/plugin-react` | ^6.0.1 | Vite 的 React 插件，支持 JSX 转换和 Fast Refresh |
| `eslint` | ^10.3.0 | JavaScript 代码检查工具 |
| `@eslint/js` | ^10.0.1 | ESLint 的核心规则集 |
| `eslint-plugin-react-hooks` | ^7.1.1 | ESLint 插件，检查 React Hooks 使用规范 |
| `eslint-plugin-react-refresh` | ^0.5.2 | ESLint 插件，确保 React Fast Refresh 正常工作 |
| `@types/react` | ^19.2.14 | React 的 TypeScript 类型定义（用于编辑器智能提示） |
| `@types/react-dom` | ^19.2.3 | ReactDOM 的 TypeScript 类型定义 |
| `globals` | ^17.6.0 | 全局变量定义，供 ESLint 使用 |

### 7.2 前端项目文件详解 / Frontend File Details

#### 7.2.1 `index.html` — HTML 入口文件

```html
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>个人博客</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

**关键说明 / Key Points:**
- `<div id="root">` 是 React 应用的挂载点，所有 React 组件都会渲染到这个 div 内部
- `<script type="module" src="/src/main.jsx">` 使用 ES Module 方式加载入口文件，Vite 会自动处理模块解析
- `lang="zh-CN"` 声明页面语言为中文
- `viewport` meta 标签确保移动端响应式布局

#### 7.2.2 `src/main.jsx` — React 应用入口

```javascript
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

**关键说明 / Key Points:**
- `createRoot` 是 React 18+ 的新 API（替代了 React 17 的 `ReactDOM.render`）
- `StrictMode` 是开发模式下的严格模式，会额外检测潜在问题（如不安全的生命周期、过时的 API 等），**仅在开发环境生效，不影响生产构建**
- 渲染流程：`main.jsx` → `App.jsx` → `BrowserRouter` → 各页面组件

#### 7.2.3 `src/App.jsx` — 根组件与路由配置

```javascript
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import PostList from './components/PostList';
import PostDetail from './components/PostDetail';
import Login from './components/Login';
import Register from './components/Register';
import AdminPanel from './components/AdminPanel';
import PostForm from './components/PostForm';
import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<PostList />} />
          <Route path="/post/:id" element={<PostDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="/admin/new" element={<PostForm />} />
          <Route path="/admin/edit/:id" element={<PostForm />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
```

**路由表 / Route Table:**

| 路径 / Path | 组件 / Component | 说明 / Description |
|:---|:---|:---|
| `/` | PostList | 首页 — 文章列表，支持搜索、分类筛选、分页 |
| `/post/:id` | PostDetail | 文章详情页 — Markdown 渲染 + 评论区 |
| `/login` | Login | 登录页 — 用户名密码登录 |
| `/register` | Register | 注册页 — 创建新用户 |
| `/admin` | AdminPanel | 管理面板 — 文章列表管理（编辑/删除） |
| `/admin/new` | PostForm | 新建文章 — Markdown 编辑器 |
| `/admin/edit/:id` | PostForm | 编辑文章 — 加载已有文章数据进行编辑 |

#### 7.2.4 `src/api.js` — API 请求封装

```javascript
const API_BASE = '/api';

async function request(url, options = {}) {
  const token = localStorage.getItem('token');
  const headers = { 'Content-Type': 'application/json', ...options.headers };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${url}`, { ...options, headers });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || '请求失败');
  return data;
}

export const api = {
  // 文章相关
  getPosts: (page = 1, limit = 10, search = '', category = '') =>
    request(`/posts?page=${page}&limit=${limit}&search=${encodeURIComponent(search)}&category=${category}`),
  getPost: (id) => request(`/posts/${id}`),
  createPost: (data) => request('/posts', { method: 'POST', body: JSON.stringify(data) }),
  updatePost: (id, data) => request(`/posts/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deletePost: (id) => request(`/posts/${id}`, { method: 'DELETE' }),

  // 分类相关
  getCategories: () => request('/posts/categories'),

  // 评论相关
  getComments: (postId) => request(`/comments/post/${postId}`),
  createComment: (data) => request('/comments', { method: 'POST', body: JSON.stringify(data) }),
  deleteComment: (id) => request(`/comments/${id}`, { method: 'DELETE' }),

  // 认证相关
  login: (data) => request('/auth/login', { method: 'POST', body: JSON.stringify(data) }),
  register: (data) => request('/auth/register', { method: 'POST', body: JSON.stringify(data) }),
  getMe: () => request('/auth/me'),
};
```

**API 封装设计说明 / API Wrapper Design:**

1. **统一请求处理**：`request()` 函数封装了所有 fetch 请求的共性逻辑
2. **自动携带 Token**：从 `localStorage` 读取 JWT token，自动添加到 `Authorization` 请求头
3. **统一错误处理**：当 `res.ok` 为 false（HTTP 状态码 4xx/5xx）时，抛出错误
4. **请求路径拼接**：`API_BASE` 为 `/api`，在开发模式下通过 Vite 代理转发到后端 `localhost:3000`
5. **搜索参数编码**：`search` 参数使用 `encodeURIComponent` 编码，防止中文乱码

### 7.3 Vite 配置详解 / Vite Configuration Details

```javascript
// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:3000',
    },
  },
})
```

**配置项详解 / Configuration Details:**

| 配置项 / Config | 值 / Value | 说明 / Description |
|:---|:---|:---|
| `plugins` | `[react()]` | 启用 Vite 的 React 插件，支持 JSX 转换、Fast Refresh（热更新） |
| `server.port` | `5173` | 开发服务器监听端口（Vite 默认端口） |
| `server.proxy` | `{ '/api': 'http://localhost:3000' }` | 代理配置 — 所有以 `/api` 开头的请求转发到后端 `localhost:3000` |

**代理工作原理 / How Proxy Works:**

```
浏览器请求: http://localhost:5173/api/posts
     │
     ▼
Vite Dev Server (端口 5173)
     │  检测到路径以 /api 开头
     │  根据 proxy 配置转发请求
     ▼
后端 Express Server (端口 3000)
     │  处理请求: GET /api/posts
     │  返回 JSON 数据
     ▼
Vite Dev Server
     │  将响应返回给浏览器
     ▼
浏览器接收数据并渲染
```

> **为什么需要代理？**
> 在开发模式下，前端运行在 `localhost:5173`，后端运行在 `localhost:3000`。浏览器出于安全策略（同源策略），不允许一个端口的页面直接向另一个端口发送请求（跨域限制）。虽然后端已配置 CORS，但使用 Vite 代理可以：
> 1. 避免 CORS 配置问题
> 2. 前端代码中使用相对路径 `/api`，无需写死后端地址
> 3. 生产环境部署时，可将前端构建产物与后端放在同一域名下，无需更改代码

### 7.4 启动前端开发服务器 / Starting Frontend Dev Server

```bash
# 步骤 1：确保当前目录在 /workspace/frontend
cd /workspace/frontend

# 步骤 2：启动开发服务器
npm run dev
```

**启动成功后的控制台输出示例：**
```
VITE v8.0.12  ready in 350 ms

➜  Local:   http://localhost:5173/
➜  Network: http://192.168.1.100:5173/
➜  press h + enter to show help
```

**访问方式：**
- 本地访问：在浏览器中打开 `http://localhost:5173`
- 局域网访问：使用 Network 地址（如 `http://192.168.1.100:5173`），同一局域网内的其他设备可访问
- 按 `h` + `Enter` 可以查看 Vite 的快捷键帮助

**Vite 开发服务器特性：**
- **即时冷启动**：无需打包，直接启动开发服务器（ES Module 按需编译）
- **热模块替换（HMR）**：修改代码后，浏览器无需刷新即可看到更新，保留组件状态
- **错误提示**：代码出错时，错误信息会直接显示在浏览器页面上，精确定位到行
- **按需编译**：只编译当前访问页面所需的模块，不编译整个项目

### 7.5 前端生产构建 / Frontend Production Build

```bash
# 步骤 1：进入前端项目目录
cd /workspace/frontend

# 步骤 2：执行生产构建
npm run build
```

**构建过程详解 / Build Process Details:**

1. **代码检查**：Vite 首先检查代码中的语法错误
2. **依赖分析**：从 `index.html` 开始，分析所有 `import` 依赖关系，构建依赖图
3. **代码转换**：
   - JSX 语法转换为标准 JavaScript
   - ES Module 语法转换为兼容性更好的格式
   - 新版 JavaScript 语法（ES2020+）向下兼容转换
4. **代码压缩**：使用 esbuild 或 terser 压缩代码，移除注释、空格、缩短变量名
5. **资源处理**：CSS 文件提取、合并、压缩；图片等静态资源进行哈希命名
6. **代码分割**：自动将第三方库（如 React）与业务代码分离，生成独立的 chunk 文件
7. **输出静态文件**：所有构建产物输出到 `dist/` 目录

**构建产物 / Build Output:**

```
frontend/dist/
├── index.html              # 入口 HTML 文件（已注入正确的资源路径）
├── assets/
│   ├── index-<hash>.js     # 主 JavaScript 文件（压缩后）
│   ├── index-<hash>.css    # 样式文件（压缩后）
│   └── ...                 # 其他静态资源（图片、字体等）
└── ...
```

**构建后的控制台输出示例：**
```
vite v8.0.12 building for production...
✓ 256 modules transformed.
dist/index.html                   0.46 kB │ gzip:  0.30 kB
dist/assets/index-C3sFRRfD.css   2.15 kB │ gzip:  0.82 kB
dist/assets/index-D4kGtz9m.js   85.23 kB │ gzip: 28.64 kB
✓ built in 1.25s
```

**预览生产构建 / Preview Production Build:**

```bash
# 在本地预览生产构建效果
npm run preview
```

这会在本地启动一个静态服务器，使用 `dist/` 目录中的文件，模拟生产环境运行效果。

**代码检查 / Lint:**

```bash
# 运行 ESLint 检查代码质量
npm run lint
```

---

## 8. 完整使用指南 / Complete Usage Guide

### 8.1 同时启动前后端（完整流程） / Starting Both Frontend and Backend (Complete Workflow)

**终端 1 — 启动后端 / Terminal 1 — Start Backend:**

```bash
cd /workspace/backend
npm run dev
```

**终端 2 — 启动前端 / Terminal 2 — Start Frontend:**

```bash
cd /workspace/frontend
npm run dev
```

### 8.2 功能试用指南 / Feature Testing Guide

#### 8.2.1 访问首页 / Visit Homepage

打开浏览器，访问 `http://localhost:5173`，你会看到博客首页，包含：
- 导航栏（My Blog、首页、登录、注册）
- Hero 区域（欢迎来到我的博客）
- 搜索框
- 分类标签（全部、技术、生活、随笔、前端、后端）
- 文章列表（首次使用时为空）

#### 8.2.2 注册账号 / Register Account

1. 点击导航栏的 **"注册"** 按钮
2. 输入用户名（至少 2 个字符）和密码（至少 6 位）
3. 点击注册按钮
4. 注册成功后自动登录，导航栏会显示 "Hi, 用户名"

#### 8.2.3 登录管理员账号 / Login as Admin

1. 点击导航栏的 **"登录"** 按钮
2. 输入默认管理员账号：
   - 用户名：`admin`
   - 密码：`admin123`
3. 登录成功后，导航栏会显示 "Hi, admin"、"管理"、"写文章"、"退出" 按钮

#### 8.2.4 发布文章 / Publish Articles

1. 登录管理员账号后，点击导航栏的 **"写文章"** 按钮
2. 填写文章信息：
   - **标题**：输入文章标题
   - **摘要**：可选，文章的简短描述
   - **分类**：选择分类（技术、生活、随笔、前端、后端）
   - **标签**：输入标签，多个标签用逗号分隔（如：`React,JavaScript,Vite`）
   - **内容**：使用 Markdown 格式编写文章内容

**Markdown 示例 / Markdown Example:**

```markdown
# 这是一级标题

## 这是二级标题

这是一段普通文本，支持 **粗体**、*斜体* 和 ~~删除线~~。

- 无序列表项 1
- 无序列表项 2

1. 有序列表项 1
2. 有序列表项 2

> 这是一段引用文字

`这是一行行内代码`

```javascript
// 这是代码块
console.log('Hello, World!');
```

[链接文字](https://example.com)
```

#### 8.2.5 查看文章 / View Articles

- 在首页可以浏览所有已发布的文章
- 点击文章标题进入文章详情页
- 文章详情页使用 Markdown 渲染器将内容渲染为富文本
- 页面底部显示文章阅读量

#### 8.2.6 发表评论 / Post Comments

1. 在文章详情页底部找到评论区域
2. 输入昵称和评论内容
3. 点击 **"发表评论"** 按钮
4. 评论会立即显示在评论区

#### 8.2.7 搜索与筛选 / Search & Filter

- **搜索**：在首页搜索框输入关键词，点击搜索按钮，支持模糊匹配标题、内容和标签
- **分类筛选**：点击分类标签（如"技术"）只显示该分类下的文章
- **分页浏览**：文章数量超过 10 篇时，底部会出现分页按钮

#### 8.2.8 管理文章 / Manage Articles

1. 登录后点击导航栏的 **"管理"** 按钮，进入管理面板
2. 管理面板列出所有文章，每篇文章有 **"编辑"** 和 **"删除"** 按钮
3. 点击 **"编辑"** 进入编辑页面，修改后保存即可
4. 点击 **"删除"** 可删除文章（同时删除相关评论）

---

## 9. 常见问题排查 / Troubleshooting

### 9.1 后端问题 / Backend Issues

<details>
<summary><b>Q: 启动后端时提示 "Cannot find module 'express'"</b></summary>

**原因：** 依赖未安装或安装不完整。

**解决方案：**

```bash
cd /workspace/backend
# 删除 node_modules 和 package-lock.json，重新安装
rm -rf node_modules package-lock.json
npm install
```

</details>

<details>
<summary><b>Q: 启动后端时提示 better-sqlite3 编译错误</b></summary>

**原因：** better-sqlite3 是原生 C++ 模块，需要编译环境。缺少 C++ 编译器或 Python。

**解决方案：**

**Linux (Ubuntu/Debian):**
```bash
sudo apt update
sudo apt install -y build-essential python3
cd /workspace/backend
npm rebuild better-sqlite3
```

**macOS:**
```bash
xcode-select --install
cd /workspace/backend
npm rebuild better-sqlite3
```

**Windows:**
```bash
# 以管理员身份运行 PowerShell，安装 windows-build-tools
npm install --global windows-build-tools
cd /workspace/backend
npm rebuild better-sqlite3
```

</details>

<details>
<summary><b>Q: 端口 3000 已被占用</b></summary>

**原因：** 其他程序正在使用 3000 端口。

**解决方案：**

```bash
# 方法一：查找并终止占用 3000 端口的进程
# Linux/macOS
lsof -ti:3000 | xargs kill -9

# Windows (PowerShell)
netstat -ano | findstr :3000
# 找到 PID 后
taskkill /PID <PID> /F

# 方法二：使用其他端口启动
PORT=4000 npm run dev   # Linux/macOS
# 或 Windows PowerShell:
$env:PORT=4000; npm run dev
```

</details>

<details>
<summary><b>Q: 数据库文件损坏</b></summary>

**解决方案：**

```bash
cd /workspace/backend
# 删除数据库文件（注意：这会删除所有数据！）
rm blog.db
# 重新启动后端，会自动创建新的数据库文件
npm run dev
```

</details>

### 9.2 前端问题 / Frontend Issues

<details>
<summary><b>Q: 启动前端时提示 "Cannot find module 'vite'"</b></summary>

**解决方案：**

```bash
cd /workspace/frontend
rm -rf node_modules package-lock.json
npm install
```

</details>

<details>
<summary><b>Q: 端口 5173 已被占用</b></summary>

**解决方案：**

```bash
# 方法一：终止占用进程
# Linux/macOS
lsof -ti:5173 | xargs kill -9

# Windows (PowerShell)
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# 方法二：修改 Vite 端口
# 编辑 vite.config.js，将 port: 5173 改为其他端口（如 5174）
```

</details>

<details>
<summary><b>Q: 前端页面加载后 API 请求 404</b></summary>

**原因：** 后端服务未启动，或 Vite 代理配置问题。

**检查步骤：**

1. 确认后端已启动：访问 `http://localhost:3000/api/health` 是否返回 `{"status":"ok"}`
2. 确认 `vite.config.js` 中 proxy 配置正确：`'/api': 'http://localhost:3000'`
3. 检查浏览器控制台（F12 → Network 标签），查看具体请求的 URL 和响应状态码

</details>

<details>
<summary><b>Q: 修改代码后页面没有自动更新</b></summary>

**解决方案：**

1. 确认使用的是 `npm run dev` 而不是 `npm run preview`
2. 检查控制台是否有编译错误，编译错误会阻止 HMR
3. 尝试手动刷新浏览器（Ctrl+R / Cmd+R）
4. 如果问题持续，重启开发服务器：`Ctrl+C` 停止，然后重新 `npm run dev`

</details>

### 9.3 通用问题 / General Issues

<details>
<summary><b>Q: npm install 速度很慢</b></summary>

**解决方案：** 配置 npm 国内镜像源（中国大陆用户）

```bash
# 设置淘宝镜像源
npm config set registry https://registry.npmmirror.com

# 验证设置
npm config get registry

# 恢复默认源（如需）
npm config set registry https://registry.npmjs.org
```

</details>

<details>
<summary><b>Q: npm install 提示权限错误 (EACCES)</b></summary>

**解决方案：**

```bash
# Linux/macOS — 修复 node_modules 目录权限
sudo chown -R $(whoami) ~/.npm
sudo chown -R $(whoami) /workspace

# 或者使用 nvm 管理 Node.js 版本（推荐）
# 安装 nvm 后，Node.js 安装在用户目录，避免权限问题
```

</details>

<details>
<summary><b>Q: 忘记管理员密码</b></summary>

**解决方案：**

```bash
cd /workspace/backend
# 删除数据库文件重新生成（会丢失所有数据）
rm blog.db
npm run dev
# 重新启动后，默认管理员账号恢复为 admin / admin123
```

</details>

---

## 10. 生产环境部署 / Production Deployment

### 10.1 构建前端 / Build Frontend

```bash
cd /workspace/frontend
npm run build
```

构建产物在 `frontend/dist/` 目录中。

### 10.2 部署方案一：后端托管静态文件 / Option 1: Backend Hosts Static Files

修改 `backend/server.js`，添加静态文件服务：

```javascript
const express = require('express');
const path = require('path');
// ... 其他代码 ...

// 在生产环境中托管前端构建产物
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../frontend/dist')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/dist', 'index.html'));
  });
}

// ... 路由和其他代码 ...
```

然后将前端构建产物复制到后端能访问到的位置：

```bash
# 从项目根目录执行
cp -r frontend/dist backend/public
```

启动后端：

```bash
cd /workspace/backend
NODE_ENV=production npm start
```

访问 `http://localhost:3000` 即可使用完整应用。

### 10.3 部署方案二：Nginx 反向代理 / Option 2: Nginx Reverse Proxy

**Nginx 配置示例：**

```nginx
server {
    listen 80;
    server_name your-domain.com;

    # 前端静态文件
    root /workspace/frontend/dist;
    index index.html;

    # 前端路由（SPA 路由回退）
    location / {
        try_files $uri $uri/ /index.html;
    }

    # API 代理到后端
    location /api/ {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

然后使用 PM2 管理后端进程：

```bash
# 安装 PM2
npm install -g pm2

# 启动后端
cd /workspace/backend
pm2 start server.js --name blog-backend

# 设置开机自启
pm2 startup
pm2 save

# 常用 PM2 命令
pm2 status          # 查看状态
pm2 logs blog-backend  # 查看日志
pm2 restart blog-backend  # 重启
pm2 stop blog-backend     # 停止
```

### 10.4 环境变量配置 / Environment Variables

生产环境建议设置以下环境变量：

```bash
# 创建 .env 文件（不要提交到版本控制）
export NODE_ENV=production
export PORT=3000
export JWT_SECRET=your-strong-random-secret-key-here
```

> **安全提醒 / Security Reminder:**
> - 生产环境务必修改默认的 JWT_SECRET（`blog-secret-key-2024`）
> - 务必修改默认管理员密码（`admin123`）
> - 建议使用 HTTPS（通过 Nginx + Let's Encrypt 配置 SSL 证书）
> - 定期备份 `blog.db` 数据库文件
> - 不要将 `.env` 文件提交到 Git 仓库

---

## 附录 A：快速启动脚本 / Appendix A: Quick Start Script

在项目根目录 `/workspace` 创建 `start.sh` 脚本：

```bash
#!/bin/bash
# 快速启动脚本 — 一键安装依赖并启动前后端

echo "=========================================="
echo "  个人博客系统 — 快速启动 / Quick Start"
echo "=========================================="

# 安装后端依赖
echo ""
echo "[1/4] 安装后端依赖..."
cd /workspace/backend
npm install

# 安装前端依赖
echo ""
echo "[2/4] 安装前端依赖..."
cd /workspace/frontend
npm install

# 启动后端（后台运行）
echo ""
echo "[3/4] 启动后端服务 (端口 3000)..."
cd /workspace/backend
node server.js &
BACKEND_PID=$!
echo "后端 PID: $BACKEND_PID"

# 等待后端启动
sleep 2

# 启动前端
echo ""
echo "[4/4] 启动前端开发服务器 (端口 5173)..."
cd /workspace/frontend
npm run dev

# 当前端停止时，也停止后端
kill $BACKEND_PID 2>/dev/null
echo ""
echo "所有服务已停止。"
```

使用方法：

```bash
cd /workspace
chmod +x start.sh
./start.sh
```

---

## 附录 B：npm 脚本速查表 / Appendix B: npm Scripts Cheat Sheet

| 目录 / Directory | 命令 / Command | 功能 / Function |
|:---|:---|:---|
| `backend/` | `npm install` | 安装后端依赖 |
| `backend/` | `npm run dev` | 启动后端（开发模式） |
| `backend/` | `npm start` | 启动后端（生产模式） |
| `frontend/` | `npm install` | 安装前端依赖 |
| `frontend/` | `npm run dev` | 启动前端开发服务器（HMR 热更新） |
| `frontend/` | `npm run build` | 构建前端生产版本 |
| `frontend/` | `npm run preview` | 本地预览生产构建 |
| `frontend/` | `npm run lint` | 运行 ESLint 代码检查 |

---

## 附录 C：默认账号信息 / Appendix C: Default Account Information

| 项目 / Item | 值 / Value |
|:---|:---|
| 管理员用户名 / Admin Username | `admin` |
| 管理员密码 / Admin Password | `admin123` |
| 管理员角色 / Admin Role | `admin` |

> **⚠️ 安全警告 / Security Warning:** 生产环境中务必修改默认密码！

---

> **文档生成时间 / Document Generated:** 2026-06-19
> **项目版本 / Project Version:** 1.0.0