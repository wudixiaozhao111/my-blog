import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../api';

export default function PostForm() {
  const { id } = useParams();
  const isEdit = !!id;
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [summary, setSummary] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [tags, setTags] = useState('');
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) { navigate('/login'); return; }
    api.getCategories().then(d => setCategories(d.categories)).catch(() => {});
    if (isEdit) {
      api.getPost(id).then(d => {
        setTitle(d.post.title);
        setContent(d.post.content);
        setSummary(d.post.summary || '');
        setCategoryId(d.post.category_id || '');
        setTags(d.post.tags || '');
      });
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = { title, content, summary, category_id: categoryId || null, tags };
      if (isEdit) await api.updatePost(id, data);
      else await api.createPost(data);
      navigate('/admin');
    } catch (e) { setError(e.message); }
    finally { setLoading(false); }
  };

  return (
    <div className="container">
      <div className="form-card">
        <h2>{isEdit ? '编辑文章' : '写文章'}</h2>
        {error && <p className="error">{error}</p>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>标题</label>
            <input value={title} onChange={e => setTitle(e.target.value)} required />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>分类</label>
              <select value={categoryId} onChange={e => setCategoryId(e.target.value)}>
                <option value="">无分类</option>
                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>标签（逗号分隔）</label>
              <input value={tags} onChange={e => setTags(e.target.value)} placeholder="如: JavaScript, React" />
            </div>
          </div>
          <div className="form-group">
            <label>摘要</label>
            <input value={summary} onChange={e => setSummary(e.target.value)} />
          </div>
          <div className="form-group">
            <label>内容（支持 Markdown）</label>
            <textarea rows="18" value={content} onChange={e => setContent(e.target.value)} required />
          </div>
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? '保存中...' : '保存'}
          </button>
        </form>
      </div>
    </div>
  );
}