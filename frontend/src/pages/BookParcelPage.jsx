import { useState } from 'react';

const DEMO_HUBS = [
  { _id: 'hub1', name: 'Ahmedabad Central Hub', city: 'Ahmedabad' },
  { _id: 'hub2', name: 'Vadodara Express Hub', city: 'Vadodara' },
];

function BookParcelPage() {
  const [originHubId, setOriginHubId] = useState(DEMO_HUBS[0]._id);
  const [destinationCity, setDestinationCity] = useState('');
  const [weightKg, setWeightKg] = useState('1');
  const [serviceType, setServiceType] = useState('standard');
  const [message, setMessage] = useState('');

  // Derived during render (not stored in a separate state variable)
  const numericWeight = parseFloat(weightKg) || 0;
  const baseCharge = 50 + 20 * numericWeight;
  const estimatedCharge =
    numericWeight > 0
      ? Math.round(serviceType === 'express' ? baseCharge * 1.5 : baseCharge)
      : 0;

  function handleSubmit(e) {
    e.preventDefault();
    setMessage(`Parcel booked (Demo)! Estimated charge: ₹${estimatedCharge}`);
  }

  return (
    <div className="page-container">
      <div className="card form-card">
        <h2>Book a Parcel</h2>
        <p className="subtitle">Fill in shipment details to calculate charges and book.</p>

        {message && <div className="alert alert-success">{message}</div>}

        <form onSubmit={handleSubmit} className="form">
          <div className="form-group">
            <label>Origin Hub</label>
            <select
              value={originHubId}
              onChange={(e) => setOriginHubId(e.target.value)}
            >
              {DEMO_HUBS.map((hub) => (
                <option key={hub._id} value={hub._id}>
                  {hub.name} ({hub.city})
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Destination City</label>
            <input
              type="text"
              value={destinationCity}
              onChange={(e) => setDestinationCity(e.target.value)}
              placeholder="e.g. Surat"
              required
            />
          </div>

          <div className="form-group">
            <label>Weight (kg)</label>
            <input
              type="number"
              step="0.1"
              min="0.1"
              max="30"
              value={weightKg}
              onChange={(e) => setWeightKg(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Service Type</label>
            <select
              value={serviceType}
              onChange={(e) => setServiceType(e.target.value)}
            >
              <option value="standard">Standard</option>
              <option value="express">Express (1.5x)</option>
            </select>
          </div>

          <div className="estimate-box">
            Estimated charge: <strong>₹{estimatedCharge}</strong>
          </div>

          <button type="submit" className="btn-primary">
            Book Parcel
          </button>
        </form>
      </div>
    </div>
  );
}

export default BookParcelPage;
