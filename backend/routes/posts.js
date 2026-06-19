const express = require('express');
const { db } = require('../database');
const { authenticate, requireAdmin } = require('./auth');

const router = express.Router();

// 公开：获取文章列表（分页 + 搜索 + 分类筛选）
router.get('/', (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const offset = (page - 1) * limit;
  const { search, category } = req.query;

  let where = '';
  const params = [];
  if (search) {
    where += ' AND (p.title LIKE ? OR p.content LIKE ? OR p.tags LIKE ?)';
    params.push(`%${search}%`, `%${search}%`, `%${search}%`);
  }
  if (category) {
    where += ' AND p.category_id = ?';
    params.push(category);
  }

  const posts = db.prepare(`
    SELECT p.id, p.title, p.summary, p.tags, p.category_id, p.view_count, p.created_at, p.updated_at, u.username AS author
    FROM posts p JOIN users u ON p.author_id = u.id
    WHERE 1=1 ${where}
    ORDER BY p.created_at DESC LIMIT ? OFFSET ?
  `).all(...params, limit, offset);

  const total = db.prepare(`SELECT COUNT(*) AS count FROM posts p WHERE 1=1 ${where}`).get(...params).count;

  // 附上分类名
  const catMap = {};
  db.prepare('SELECT id, name FROM categories').all().forEach(c => catMap[c.id] = c.name);
  posts.forEach(p => { p.category_name = catMap[p.category_id] || ''; });

  res.json({
    posts,
    pagination: { page, limit, total, totalPages: Math.ceil(total / limit) }
  });
});

// 公开：获取分类列表
router.get('/categories', (req, res) => {
  const cats = db.prepare('SELECT * FROM categories ORDER BY id').all();
  res.json({ categories: cats });
});

// 公开：获取单篇文章（+ 阅读量 +1）
router.get('/:id', (req, res) => {
  const post = db.prepare(`
    SELECT p.*, u.username AS author
    FROM posts p JOIN users u ON p.author_id = u.id WHERE p.id = ?
  `).get(req.params.id);

  if (!post) return res.status(404).json({ error: '文章不存在' });

  db.prepare('UPDATE posts SET view_count = view_count + 1 WHERE id = ?').run(req.params.id);
  post.view_count += 1;

  const catMap = {};
  db.prepare('SELECT id, name FROM categories').all().forEach(c => catMap[c.id] = c.name);
  post.category_name = catMap[post.category_id] || '';

  res.json({ post });
});

// 需要认证：创建文章
router.post('/', authenticate, (req, res) => {
  const { title, content, summary, category_id, tags } = req.body;
  if (!title || !content) return res.status(400).json({ error: '标题和内容不能为空' });

  const result = db.prepare(
    'INSERT INTO posts (title, content, summary, category_id, tags, author_id) VALUES (?, ?, ?, ?, ?, ?)'
  ).run(title, content, summary || '', category_id || null, tags || '', req.user.id);

  const post = db.prepare('SELECT * FROM posts WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json({ post });
});

// 需要认证：更新文章
router.put('/:id', authenticate, (req, res) => {
  const post = db.prepare('SELECT * FROM posts WHERE id = ?').get(req.params.id);
  if (!post) return res.status(404).json({ error: '文章不存在' });

  const { title, content, summary, category_id, tags } = req.body;
  db.prepare(`
    UPDATE posts SET title=?, content=?, summary=?, category_id=?, tags=?, updated_at=CURRENT_TIMESTAMP WHERE id=?
  `).run(
    title || post.title, content || post.content,
    summary !== undefined ? summary : post.summary,
    category_id !== undefined ? category_id : post.category_id,
    tags !== undefined ? tags : post.tags,
    req.params.id
  );

  const updated = db.prepare('SELECT * FROM posts WHERE id = ?').get(req.params.id);
  res.json({ post: updated });
});

// 需要认证：删除文章
router.delete('/:id', authenticate, (req, res) => {
  const post = db.prepare('SELECT * FROM posts WHERE id = ?').get(req.params.id);
  if (!post) return res.status(404).json({ error: '文章不存在' });
  db.prepare('DELETE FROM posts WHERE id = ?').run(req.params.id);
  res.json({ message: '删除成功' });
});

module.exports = router;