import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { getItems, deleteItem } from '../services/itemService';
import BorrowForm from '../components/BorrowForm';

export default function Items() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    setError('');
    getItems({ search, page })
      .then(({ data }) => { setItems(data.items); setPages(data.pages); })
      .catch((err) => setError(err.response?.data?.message || 'Cannot reach the server'))
      .finally(() => setLoading(false));
  }, [search, page]);

  const isAdmin = JSON.parse(localStorage.getItem('user'))?.role === 'admin';

const remove = async (id) => {
  if (!window.confirm('Delete this item?')) return;
  try {
    await deleteItem(id);
    setItems(items.filter((i) => i._id !== id));
  } catch (err) {
    setError(err.response?.data?.message || 'Cannot reach the server');
  }
};

const logout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between mb-3">
        <h2>Equipment</h2>
        <Link className="btn btn-outline-primary ms-auto me-2" to="/requests">Requests</Link>
        {isAdmin && <Link className="btn btn-success me-2" to="/items/new">Add</Link>}
        <button className="btn btn-outline-danger" onClick={logout}>Log out</button>
      </div>
      <input className="form-control mb-3" placeholder="Search by name"
        value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
      {error && <div className="alert alert-danger">{error}</div>}
      {loading ? <div className="spinner-border" /> : (
        <div className="row g-3">
          {items.length === 0 && <p>No equipment found.</p>}
          {items.map((item) => (
            <div className="col-md-4" key={item._id}>
              <div className="card card-body">
                <h5><Link to={`/items/${item._id}`}>{item.name}</Link></h5>
                <p className="mb-0">{item.category} · {item.serialNumber}</p>
                <small>Condition: {item.condition}</small>
                {JSON.parse(localStorage.getItem('user'))?.role !== 'admin' && item.condition === 'good' && <BorrowForm itemId={item._id} />}
                {isAdmin && (
  <div className="mt-2">
    <Link className="btn btn-sm btn-primary me-2" to={`/items/${item._id}/edit`}>Edit</Link>
    <button className="btn btn-sm btn-danger" onClick={() => remove(item._id)}>Delete</button>
  </div>
)}
              </div>
            </div>
          ))}
        </div>
      )}
      <div className="mt-3">
        <button className="btn btn-secondary me-2" disabled={page <= 1}
          onClick={() => setPage(page - 1)}>Previous</button>
        <button className="btn btn-secondary" disabled={page >= pages}
          onClick={() => setPage(page + 1)}>Next</button>
      </div>
    </div>
  );
}