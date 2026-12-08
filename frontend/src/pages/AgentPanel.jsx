import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import Footer from '../components/Footer'
import { API_BASE } from '../api'

const STATUS_FLOW = ['booked', 'in-transit', 'out-for-delivery', 'delivered']

export default function AgentPanel() {
  const { token } = useAuth()

  // Hub management
  const [hubs, setHubs] = useState([])
  const [hubsLoading, setHubsLoading] = useState(true)
  const [hubsError, setHubsError] = useState('')

  const [parcels, setParcels] = useState([])
  const [parcelsLoading, setParcelsLoading] = useState(true)
  const [parcelsError, setParcelsError] = useState('')

  // Status update
  const [parcelId, setParcelId] = useState('')
  const [newStatus, setNewStatus] = useState('in-transit')
  const [statusLoading, setStatusLoading] = useState(false)
  const [statusFeedback, setStatusFeedback] = useState(null) // { type: 'success'|'error', msg }
  const selectedParcel = parcels.find(parcel => parcel._id === parcelId)

  useEffect(() => {
    async function fetchHubs() {
      try {
        const res = await fetch(`${API_BASE}/api/v1/hubs`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        const data = await res.json()
        if (!data.success) throw new Error(data.message || 'Failed to load hubs')
        setHubs(data.hubs || [])
      } catch (err) {
        setHubsError(err.message || 'Failed to load hubs')
      } finally {
        setHubsLoading(false)
      }
    }
    fetchHubs()
  }, [token])

  useEffect(() => {
    async function fetchParcels() {
      try {
        const res = await fetch(`${API_BASE}/api/v1/parcels`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        const data = await res.json()
        if (!data.success) throw new Error(data.message || 'Failed to load parcels')
        setParcels(data.parcels || [])
      } catch (err) {
        setParcelsError(err.message || 'Failed to load parcels')
      } finally {
        setParcelsLoading(false)
      }
    }
    fetchParcels()
  }, [token])

  async function toggleHub(hub) {
    const updated = !hub.isOperational
    try {
      const res = await fetch(`${API_BASE}/api/v1/hubs/${hub._id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ isOperational: updated }),
      })
      const data = await res.json()
      if (!data.success) throw new Error(data.message || 'Update failed')
      setHubs(prev => prev.map(h => h._id === hub._id ? data.hub : h))
    } catch (err) {
      alert(err.message || 'Failed to update hub.')
    }
  }

  async function handleStatusUpdate(e) {
    e.preventDefault()
    if (!parcelId.trim()) {
      setStatusFeedback({ type: 'error', msg: 'Please enter a Parcel ID.' })
      return
    }
    setStatusLoading(true)
    setStatusFeedback(null)
    try {
      const res = await fetch(`${API_BASE}/api/v1/parcels/${parcelId.trim()}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      })
      const data = await res.json()
      if (!data.success) throw new Error(data.message || 'Status update failed')
      setParcels(prev => prev.map(parcel => parcel._id === data.parcel._id ? data.parcel : parcel))
      setStatusFeedback({ type: 'success', msg: `Status updated to "${newStatus}" successfully.` })
      const nextStatusIndex = STATUS_FLOW.indexOf(newStatus) + 1
      if (nextStatusIndex < STATUS_FLOW.length) {
        setNewStatus(STATUS_FLOW[nextStatusIndex])
      }
    } catch (err) {
      setStatusFeedback({ type: 'error', msg: err.message || 'Status update failed.' })
    } finally {
      setStatusLoading(false)
    }
  }

  return (
    <div className="agent-page">
      <div className="agent-content">
        {/* Left — Hub Management */}
        <div className="agent-col-left card-hard" style={{ padding: 24 }}>
          <h2>Hub Management</h2>
          {hubsLoading && <p style={{ color: 'var(--mute)', fontSize: 14 }}>Loading hubs…</p>}
          {hubsError && <p className="form-error">{hubsError}</p>}
          {!hubsLoading && !hubsError && hubs.map(hub => (
            <div key={hub._id} className={`hub-row${!hub.isOperational ? ' inactive' : ''}`}>
              <div className="hub-info">
                <span className={`hub-name${!hub.isOperational ? ' strikethrough' : ''}`}>
                  {hub.name}
                </span>
                <span className="hub-meta">{hub.city} — {hub.pincode}</span>
              </div>
              <label className="toggle-switch" aria-label={`Toggle ${hub.name}`}>
                <input
                  type="checkbox"
                  checked={hub.isOperational}
                  onChange={() => toggleHub(hub)}
                />
                <span className="toggle-track" />
              </label>
            </div>
          ))}
        </div>

        {/* Right — Parcel list and status updates */}
        <div className="agent-col-right">
          <h2>Parcels</h2>
          {parcelsLoading && <p style={{ color: 'var(--mute)', fontSize: 14 }}>Loading parcels…</p>}
          {parcelsError && <p className="form-error">{parcelsError}</p>}
          {!parcelsLoading && !parcelsError && parcels.length === 0 && (
            <p className="agent-empty">No parcels have been booked yet.</p>
          )}
          {!parcelsLoading && !parcelsError && parcels.length > 0 && (
            <div className="agent-parcel-list">
              {parcels.map(parcel => (
                <div className="agent-parcel-row" key={parcel._id}>
                  <div>
                    <strong>{parcel.trackingId}</strong>
                    <span>{parcel.destinationCity} · {parcel.status}</span>
                  </div>
                  <button
                    type="button"
                    className="btn-link"
                    onClick={() => {
                      setParcelId(parcel._id)
                      const nextStatusIndex = STATUS_FLOW.indexOf(parcel.status) + 1
                      if (nextStatusIndex < STATUS_FLOW.length) {
                        setNewStatus(STATUS_FLOW[nextStatusIndex])
                      }
                    }}
                  >
                    Select
                  </button>
                </div>
              ))}
            </div>
          )}

          <h2 className="agent-status-heading">Update Parcel Status</h2>
          <div className="status-form-panel">
            <form onSubmit={handleStatusUpdate} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="form-group">
                <label htmlFor="parcel-id">Parcel ID (MongoDB _id)</label>
                <input
                  id="parcel-id"
                  className="form-input"
                  type="text"
                  value={parcelId}
                  onChange={e => { setParcelId(e.target.value); setStatusFeedback(null) }}
                  placeholder="e.g. 64a1f2b3c4d5e6f7a8b9c0d1"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="new-status">New Status</label>
                <select
                  id="new-status"
                  className="form-select"
                  value={newStatus}
                  onChange={e => setNewStatus(e.target.value)}
                >
                  <option value="in-transit">in-transit</option>
                  <option value="out-for-delivery">out-for-delivery</option>
                  <option value="delivered">delivered</option>
                </select>
              </div>
              <button type="submit" className="btn-full" disabled={statusLoading || selectedParcel?.status === 'delivered'}>
                {statusLoading ? 'Updating…' : 'Update Status'}
              </button>
            </form>

            {statusFeedback && (
              <div className={`agent-feedback ${statusFeedback.type}`}>
                {statusFeedback.msg}
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
