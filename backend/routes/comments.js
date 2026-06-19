const express = require('express');
const { db } = require('../database');

const router = express.Router();

// 获取某篇文章的评论
router.get('/post/:postId', (req, res) => {
  const comments = db.prepare(
    'SELECT * FROM comments WHERE post_id = ? ORDER BY created_at ASC'
  ).all(req.params.postId);
  res.json({ comments });
});

// 发表评论（无需登录）
router.post('/', (req, res) => {
  const { post_id, author_name, content } = req.body;
  if (!post_id || !author_name || !content) return res.status(400).json({ error: '请填写完整' });
  if (author_name.trim().length < 1) return res.status(400).json({ error: '请输入昵称' });
  if (content.trim().length < 1) return res.status(400).json({ error: '评论内容不能为空' });

  const result = db.prepare(
    'INSERT INTO comments (post_id, author_name, content) VALUES (?, ?, ?)'
  ).run(post_id, author_name.trim(), content.trim());

  const comment = db.prepare('SELECT * FROM comments WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json({ comment });
});

// 删除评论（需认证）
router.delete('/:id', (req, res) => {
  db.prepare('DELETE FROM comments WHERE id = ?').run(req.params.id);
  res.json({ message: '删除成功' });
});

module.exports = router;