import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { getItem, createItem, updateItem } from '../services/itemService';

export default function ItemForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', category: '', serialNumber: '', condition: 'good', description: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const showError = (err) => setError(err.response?.data?.message || 'Cannot reach the server');

  useEffect(() => {
    if (id) getItem(id).then(({ data }) => setForm(data)).catch(showError);
  }, [id]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (id) await updateItem(id,form);
      else await createItem(form);
      navigate('/');
    } catch (err) {
      showError(err);
    } finally {
      setLoading(false);
    }
  };

  const input = (name, label) => (
    <input className="form-control mb-3" name={name} placeholder={label}
      value={form[name] || ''} onChange={change} required />
  );

  return (
    <div className="container mt-4" style={{ maxWidth: 500 }}>
      <Link to="/">← Equipment</Link>
      <h2 className="my-3">{id ? 'Edit' : 'Add'} equipment</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={submit}>
        {input('name', 'Name')}
        {input('category', 'Category')}
        {input('serialNumber', 'Serial number')}
        <select className="form-select mb-3" name="condition" value={form.condition} onChange={change}>
          <option>good</option>
          <option>damaged</option>
          <option>under repair</option>
        </select>
        <textarea className="form-control mb-3" name="description" placeholder="Description (optional)"
          value={form.description || ''} onChange={change} />
        <button className="btn btn-primary" disabled={loading}>{loading ? 'Saving...' : 'Save'}</button>
      </form>
    </div>
  );
}