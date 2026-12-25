import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register } from '../services/authService';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(form);
      window.alert('Account created. Please log in.');
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Cannot reach the server');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: 400 }}>
      <h2 className="mb-3">Create account</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={submit}>
        <input className="form-control mb-3" name="name" placeholder="Full name" onChange={change} required />
        <input className="form-control mb-3" type="email" name="email" placeholder="Email" onChange={change} required />
        <input className="form-control mb-3" type="password" name="password"
          placeholder="Password (6 or more characters)" minLength={6} onChange={change} required />
        <button className="btn btn-primary w-100" disabled={loading}>
          {loading ? 'Creating...' : 'Register'}
        </button>
      </form>
      <p className="mt-3">Already have an account? <Link to="/login">Log in</Link></p>
    </div>
  );
}