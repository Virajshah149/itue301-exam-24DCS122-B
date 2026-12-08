import { useState } from 'react';
import ParcelCard from '../components/ParcelCard';

const SAMPLE_PARCELS = [
  {
    _id: '1',
    trackingId: 'SP1001',
    destinationCity: 'Surat',
    weightKg: 2,
    serviceType: 'express',
    status: 'booked',
    charge: 135,
  },
  {
    _id: '2',
    trackingId: 'SP1002',
    destinationCity: 'Rajkot',
    weightKg: 4,
    serviceType: 'standard',
    status: 'in-transit',
    charge: 130,
  },
];

function MyParcelsPage() {
  const [parcels, setParcels] = useState(SAMPLE_PARCELS);
  const [statusFilter, setStatusFilter] = useState('All');

  function handleCancel(trackingId) {
    setParcels((prev) =>
      prev.map((p) =>
        p.trackingId === trackingId ? { ...p, status: 'cancelled' } : p
      )
    );
  }

  const filteredParcels =
    statusFilter === 'All'
      ? parcels
      : parcels.filter((p) => p.status === statusFilter);

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>My Parcels</h2>
        <div className="filter-group">
          <label htmlFor="status-filter">Filter by Status:</label>
          <select
            id="status-filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All</option>
            <option value="booked">booked</option>
            <option value="in-transit">in-transit</option>
            <option value="out-for-delivery">out-for-delivery</option>
            <option value="delivered">delivered</option>
            <option value="cancelled">cancelled</option>
          </select>
        </div>
      </div>

      {filteredParcels.length === 0 ? (
        <p className="empty-text">No parcels found.</p>
      ) : (
        <div className="parcels-grid">
          {filteredParcels.map((parcel) => (
            <ParcelCard
              key={parcel.trackingId}
              trackingId={parcel.trackingId}
              destinationCity={parcel.destinationCity}
              weightKg={parcel.weightKg}
              serviceType={parcel.serviceType}
              status={parcel.status}
              charge={parcel.charge}
              onCancel={handleCancel}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default MyParcelsPage;
