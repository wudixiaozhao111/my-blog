import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { api } from '../api';

export default function Register() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    if (password !== confirm) { setError('两次密码不一致'); return; }
    if (password.length < 6) { setError('密码至少6位'); return; }
    setLoading(true);
    try {
      const data = await api.register({ username, password });
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      navigate('/');
    } catch (e) { setError(e.message); }
    finally { setLoading(false); }
  };

  return (
    <div className="container">
      <div className="form-card">
        <h2>注册账号</h2>
        {error && <p className="error">{error}</p>}
        <form onSubmit={handleRegister}>
          <div className="form-group">
            <label>用户名</label>
            <input value={username} onChange={e => setUsername(e.target.value)} placeholder="至少2个字符" required />
          </div>
          <div className="form-group">
            <label>密码</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="至少6位" required />
          </div>
          <div className="form-group">
            <label>确认密码</label>
            <input type="password" value={confirm} onChange={e => setConfirm(e.target.value)} placeholder="再次输入密码" required />
          </div>
          <button type="submit" className="btn-primary" disabled={loading}>{loading ? '注册中...' : '注册'}</button>
        </form>
        <p className="form-footer">已有账号？<Link to="/login">去登录</Link></p>
      </div>
    </div>
  );
}