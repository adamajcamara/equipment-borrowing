import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login } from '../services/authService';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await login(form);
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Cannot reach the server');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: 400 }}>
      <h2 className="mb-3">Equipment Borrowing</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={submit}>
        <input className="form-control mb-3" type="email" name="email"
          placeholder="Email" onChange={change} required />
        <input className="form-control mb-3" type="password" name="password"
          placeholder="Password" onChange={change} required />
        <button className="btn btn-primary w-100" disabled={loading}>
          {loading ? <span className="spinner-border spinner-border-sm" /> : 'Log in'}
        </button>
      </form>
      <p className="mt-3">New here? <Link to="/register">Create an account</Link></p>
    </div>
  );
}