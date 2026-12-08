import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL;

function AgentPanel() {
  const [trackingId, setTrackingId] = useState('');
  const [nextStatus, setNextStatus] = useState('in-transit');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  async function handleStatusUpdate(e) {
    e.preventDefault();
    setMessage('');
    setError('');

    try {
      const res = await fetch(`${API_URL}/api/v1/parcels/${trackingId}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: nextStatus }),
      });

      if (res.status === 401) {
        logout();
        navigate('/');
        return;
      }

      const data = await res.json();
      if (!res.ok) {
        setError(data.message || 'Failed to update status.');
        return;
      }

      setMessage(`Parcel ${data.data.trackingId} updated to "${data.data.status}".`);
      setTrackingId('');
    } catch (err) {
      setError('Unable to connect to the server.');
    }
  }

  return (
    <div className="page-container">
      <div className="card form-card">
        <h2>Delivery Agent Panel</h2>
        <p className="subtitle">Update parcel delivery status (forward-only).</p>

        {error && <div className="alert alert-error">{error}</div>}
        {message && <div className="alert alert-success">{message}</div>}

        <form onSubmit={handleStatusUpdate} className="form">
          <div className="form-group">
            <label>Parcel Tracking ID</label>
            <input
              type="text"
              value={trackingId}
              onChange={(e) => setTrackingId(e.target.value)}
              placeholder="e.g. SP173..."
              required
            />
          </div>

          <div className="form-group">
            <label>Next Status</label>
            <select
              value={nextStatus}
              onChange={(e) => setNextStatus(e.target.value)}
            >
              <option value="in-transit">in-transit</option>
              <option value="out-for-delivery">out-for-delivery</option>
              <option value="delivered">delivered</option>
            </select>
          </div>

          <button type="submit" className="btn-primary">
            Update Parcel Status
          </button>
        </form>
      </div>
    </div>
  );
}

export default AgentPanel;
