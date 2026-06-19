import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { api } from '../api';

function CommentSection({ postId }) {
  const [comments, setComments] = useState([]);
  const [name, setName] = useState('');
  const [content, setContent] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => { api.getComments(postId).then(d => setComments(d.comments)).catch(() => {}); }, [postId]);

  const submit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !content.trim()) return;
    setSubmitting(true);
    try {
      const d = await api.createComment({ post_id: Number(postId), author_name: name, content });
      setComments([...comments, d.comment]);
      setName('');
      setContent('');
    } catch (e) { alert(e.message); }
    finally { setSubmitting(false); }
  };

  return (
    <div className="comments-section">
      <h3>评论 ({comments.length})</h3>
      {comments.map(c => (
        <div key={c.id} className="comment">
          <div className="comment-header">
            <strong>{c.author_name}</strong>
            <span>{new Date(c.created_at).toLocaleDateString('zh-CN')}</span>
          </div>
          <p>{c.content}</p>
        </div>
      ))}
      <form className="comment-form" onSubmit={submit}>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="你的昵称" required />
        <textarea value={content} onChange={e => setContent(e.target.value)} placeholder="写下你的评论..." rows={3} required />
        <button type="submit" disabled={submitting}>{submitting ? '提交中...' : '发表评论'}</button>
      </form>
    </div>
  );
}

export default function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.getPost(id).then(d => setPost(d.post)).catch(e => setError(e.message)).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="container"><p className="loading">加载中...</p></div>;
  if (error) return <div className="container"><p className="error">{error}</p></div>;
  if (!post) return <div className="container"><p>文章不存在</p></div>;

  return (
    <div className="container">
      <article className="post-detail">
        <h1>{post.title}</h1>
        <p className="post-meta">
          <span>{post.author}</span>
          <span>·</span>
          <span>{new Date(post.created_at).toLocaleDateString('zh-CN')}</span>
          {post.category_name && <><span>·</span><span>{post.category_name}</span></>}
          <span>·</span>
          <span>{post.view_count} 阅读</span>
        </p>
        {post.tags && (
          <div className="post-tags">
            {post.tags.split(',').filter(Boolean).map((t, i) => (
              <span key={i} className="tag">{t.trim()}</span>
            ))}
          </div>
        )}
        <div className="post-content">
          <ReactMarkdown>{post.content}</ReactMarkdown>
        </div>
      </article>

      <Link to="/" className="btn-back">← 返回首页</Link>
      <CommentSection postId={id} />
    </div>
  );
}