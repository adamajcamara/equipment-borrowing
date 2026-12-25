import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getReservation, updateReservation } from '../services/reservationService'; 

export default function RequestDetails() {
  const { id } = useParams();
  const [request, setRequest] = useState(null);
  const [dates, setDates] = useState({ startDate: '', endDate: '' });
  const [message, setMessage] = useState(null);

  const showError = (err) =>
    setMessage({ type: 'danger', text: err.response?.data?.message || 'Cannot reach the server' });

  useEffect(() => {
    getReservation(id)
      .then(({ data }) => {
        setRequest(data);
        setDates({ startDate: data.startDate.slice(0, 10), endDate: data.endDate.slice(0, 10) });
      })
      .catch(showError);
  }, [id]);

  const change = (e) => setDates({ ...dates, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setMessage(null);
    try {
      await updateReservation(id, dates);
      setMessage({ type: 'success', text: 'Dates updated' });
    } catch (err) {
      showError(err);
    }
  };

  return (
    <div className="container mt-4" style={{ maxWidth: 500 }}>
      <Link to="/requests">← Requests</Link>
      {message && <div className={`alert alert-${message.type} mt-3`}>{message.text}</div>}
      {!request && !message && <div className="spinner-border d-block mt-3" />}
      {request && (
        <form onSubmit={submit} className="card card-body mt-3">
          <h3>{request.item?.name || 'Deleted item'}</h3>
          <p>Borrower: {request.user?.name}</p>
          <p>Status: <b>{request.status}</b></p>
          <label>From</label>
          <input className="form-control mb-2" type="date" name="startDate"
            value={dates.startDate} onChange={change} disabled={request.status !== 'pending'} required />
          <label>To</label>
          <input className="form-control mb-3" type="date" name="endDate"
            value={dates.endDate} onChange={change} disabled={request.status !== 'pending'} required />
          {request.status === 'pending' && <button className="btn btn-primary">Save dates</button>}
        </form>
      )}
    </div>
  );
}