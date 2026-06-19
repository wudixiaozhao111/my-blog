import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api';

export default function AdminPanel() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) { navigate('/login'); return; }
    api.getPosts(1, 1000).then(d => setPosts(d.posts)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!confirm('确定删除这篇文章？')) return;
    try { await api.deletePost(id); setPosts(posts.filter(p => p.id !== id)); }
    catch (e) { alert(e.message); }
  };

  if (loading) return <div className="container"><p className="loading">加载中...</p></div>;

  return (
    <div className="container">
      <div className="admin-header">
        <h1>管理后台</h1>
        <Link to="/admin/new" className="btn-primary">写文章</Link>
      </div>
      {posts.length === 0 ? (
        <p className="empty">暂无文章，<Link to="/admin/new">写一篇</Link></p>
      ) : (
        <table className="admin-table">
          <thead>
            <tr>
              <th>标题</th>
              <th>分类</th>
              <th>阅读</th>
              <th>创建时间</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            {posts.map(post => (
              <tr key={post.id}>
                <td><Link to={`/post/${post.id}`}>{post.title}</Link></td>
                <td>{post.category_name || '-'}</td>
                <td>{post.view_count}</td>
                <td>{new Date(post.created_at).toLocaleDateString('zh-CN')}</td>
                <td className="actions">
                  <Link to={`/admin/edit/${post.id}`} className="btn-edit">编辑</Link>
                  <button onClick={() => handleDelete(post.id)} className="btn-delete">删除</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}