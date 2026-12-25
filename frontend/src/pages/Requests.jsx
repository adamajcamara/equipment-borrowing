import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import{ getReservations, updateReservation, deleteReservation } from '../services/reservationService';

export default function Requests() {
  const [list, setList] = useState([]);
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const isAdmin = JSON.parse(localStorage.getItem('user'))?.role === 'admin';

  const load = () => {
    getReservations({status, page})
      .then(({ data }) => { setList(data.reservations); setPages(data.pages); })
      .catch((err) => setError(err.response?.data?.message || 'Cannot reach the server'))
      .finally(() => setLoading(false));
  };

  useEffect(load, [status, page]);

  const act = async (request) => {
    setError('');
    try {
      await request();
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Cannot reach the server');
    }
  };

  const button = (r, value, label, color) => (
    <button className={`btn btn-sm btn-${color} me-2`}
      onClick={() => act(() => updateReservation(r._id, { status: value }))}>
      {label}
    </button>
  );

  return (
    <div className="container mt-4">
      <Link to="/">← Equipment</Link>
      <h2 className="my-3">Requests</h2>
      <select className="form-select mb-3" value={status}
        onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
        <option value="">All</option>
        {['pending', 'approved', 'rejected', 'returned', 'cancelled'].map((s) => <option key={s}>{s}</option>)}
      </select>
      {error && <div className="alert alert-danger">{error}</div>}
      {loading && <div className="spinner-border" />}
      {!loading && list.length === 0 && <p>No requests found.</p>}
      {list.map((r) => (
        <div className="card card-body mb-2" key={r._id}>
          <h5><Link to={`/requests/${r._id}`}>{r.item?.name || 'Deleted item'}</Link></h5>
          <p className="mb-1">{r.user?.name} · {r.startDate.slice(0, 10)} to {r.endDate.slice(0, 10)}</p>
          <p>Status: <b>{r.status}</b> {r.overdue && <span className="badge bg-danger">Overdue</span>}</p>
          <div>
            {isAdmin && r.status === 'pending' && button(r, 'approved', 'Approve', 'success')}
            {isAdmin && r.status === 'pending' && button(r, 'rejected', 'Reject', 'warning')}
            {isAdmin && r.status === 'approved' && button(r, 'returned', 'Mark returned', 'primary')}
            {r.status === 'pending' && button(r, 'cancelled', 'Cancel', 'secondary')}
            {r.status !== 'approved' && (isAdmin || r.status !== 'returned') && (
              <button className="btn btn-sm btn-outline-danger"
                onClick={() => window.confirm('Delete this request?') && act(() => deleteReservation(r._id))}>
                Delete
              </button>
            )}
          </div>
        </div>
      ))}
      <button className="btn btn-secondary me-2" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button>
      <button className="btn btn-secondary" disabled={page >= pages} onClick={() => setPage(page + 1)}>Next</button>
    </div>
  );
}