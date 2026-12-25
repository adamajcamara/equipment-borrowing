import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getItem } from '../services/itemService';

export default function ItemDetails() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getItem(id)
      .then(({ data }) => setItem(data))
      .catch((err) => setError(err.response?.data?.message || 'Cannot reach the server'));
  }, [id]);

  return (
    <div className="container mt-4">
      <Link to="/">← Equipment</Link>
      {error && <div className="alert alert-danger mt-3">{error}</div>}
      {!item && !error && <div className="spinner-border d-block mt-3" />}
      {item && (
        <div className="card card-body mt-3">
          <h3>{item.name}</h3>
          <p>Category: {item.category}</p>
          <p>Serial number: {item.serialNumber}</p>
          <p>Condition: {item.condition}</p>
          <p>Description: {item.description || 'None'}</p>
        </div>
      )}
    </div>
  );
}