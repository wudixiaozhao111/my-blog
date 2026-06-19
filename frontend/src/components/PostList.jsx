import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';

export default function PostList() {
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => { api.getCategories().then(d => setCategories(d.categories)).catch(() => {}); }, []);
  useEffect(() => { loadPosts(1); }, [category]);

  const loadPosts = async (page) => {
    setLoading(true);
    setError('');
    try {
      const data = await api.getPosts(page, 10, search, category);
      setPosts(data.posts);
      setPagination(data.pagination);
    } catch (e) { setError(e.message); }
    finally { setLoading(false); }
  };

  const handleSearch = (e) => { e.preventDefault(); loadPosts(1); };

  return (
    <div className="container">
      <div className="hero">
        <h1>欢迎来到我的博客</h1>
        <p>分享技术、生活与思考</p>
      </div>

      <form className="search-bar" onSubmit={handleSearch}>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="搜索文章..."
        />
        <button type="submit">搜索</button>
      </form>

      <div className="category-tabs">
        <button className={!category ? 'active' : ''} onClick={() => { setCategory(''); setSearch(''); }}>全部</button>
        {categories.map(c => (
          <button key={c.id} className={category === String(c.id) ? 'active' : ''} onClick={() => setCategory(String(c.id))}>
            {c.name}
          </button>
        ))}
      </div>

      {loading ? <p className="loading">加载中...</p> :
       error ? <p className="error">{error}</p> :
       posts.length === 0 ? <p className="empty">暂无文章</p> :
       posts.map(post => (
        <article key={post.id} className="post-card">
          <h2><Link to={`/post/${post.id}`}>{post.title}</Link></h2>
          <p className="post-meta">
            <span className="post-author">{post.author}</span>
            <span>·</span>
            <span>{new Date(post.created_at).toLocaleDateString('zh-CN')}</span>
            {post.category_name && <><span>·</span><span className="post-category">{post.category_name}</span></>}
            <span>·</span>
            <span>{post.view_count} 阅读</span>
          </p>
          <p className="post-summary">{post.summary || post.content.slice(0, 150)}</p>
          {post.tags && (
            <div className="post-tags">
              {post.tags.split(',').filter(Boolean).map((t, i) => (
                <span key={i} className="tag">{t.trim()}</span>
              ))}
            </div>
          )}
        </article>
      ))}

      {pagination.totalPages > 1 && (
        <div className="pagination">
          {Array.from({ length: pagination.totalPages }, (_, i) => (
            <button key={i+1} className={pagination.page === i+1 ? 'active' : ''} onClick={() => loadPosts(i+1)}>{i+1}</button>
          ))}
        </div>
      )}
    </div>
  );
}