import { useState } from 'react';
import api from '../api';

export default function BorrowForm({ itemId }) {
  const [dates, setDates] = useState({ startDate: '', endDate: '' });
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  const change = (e) => setDates({ ...dates, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    try {
      await api.post('/reservations', { itemId, ...dates });
      setMessage({ type: 'success', text: 'Request sent' });
    } catch (err) {
      setMessage({ type: 'danger', text: err.response?.data?.message || 'Cannot reach the server' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="mt-2">
      <label>From</label>
      <input className="form-control mb-2" type="date" name="startDate" onChange={change} required />
      <label>To</label>
      <input className="form-control mb-2" type="date" name="endDate" onChange={change} required />
      <button className="btn btn-primary" disabled={loading}>
        {loading ? 'Sending...' : 'Borrow'}
      </button>
      {message && <div className={`alert alert-${message.type} mt-2`}>{message.text}</div>}
    </form>
  );
}