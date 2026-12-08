const STATUS_COLOURS = {
  booked: 'var(--status-booked)',
  'in-transit': 'var(--status-transit)',
  'out-for-delivery': 'var(--status-delivery)',
  delivered: 'var(--status-delivered)',
  cancelled: 'var(--status-cancelled)',
}

/**
 * Presentational component — no API calls.
 * Props: trackingId, destinationCity, weightKg, serviceType, status, charge, onCancel
 */
export default function ParcelCard({
  trackingId,
  destinationCity,
  weightKg,
  serviceType,
  status,
  charge,
  onCancel,
}) {
  const badgeColor = STATUS_COLOURS[status] || 'var(--text-light-muted)'

  return (
    <div className="parcel-card">
      <div className="parcel-card-row">
        <span className="parcel-tracking">{trackingId}</span>
        {serviceType === 'express' && (
          <span className="express-badge">EXPRESS</span>
        )}
      </div>

      <div className="parcel-card-row">
        <span className="parcel-destination">{destinationCity}</span>
        <span className="parcel-info-text">{weightKg} kg</span>
      </div>

      <div className="parcel-card-row">
        <span
          className="status-badge"
          style={{ background: badgeColor }}
        >
          {status}
        </span>
        <span className="parcel-card-charge">₹{charge}</span>
      </div>

      {status === 'booked' && onCancel && (
        <div style={{ marginTop: 8 }}>
          <button className="btn-danger" onClick={() => onCancel(trackingId)}>
            Cancel
          </button>
        </div>
      )}
    </div>
  )
}
