import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import LoadingSpinner from '../components/LoadingSpinner'
import Footer from '../components/Footer'
import ParcelCard from '../components/ParcelCard'
import { API_BASE } from '../api'

const FILTERS = ['All', 'booked', 'in-transit', 'out-for-delivery', 'delivered', 'cancelled']

export default function MyParcelsPage() {
  const { token, logout } = useAuth()
  const navigate = useNavigate()

  const [parcels, setParcels] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [activeFilter, setActiveFilter] = useState('All')

  useEffect(() => {
    async function fetchParcels() {
      try {
        const res = await fetch(`${API_BASE}/api/v1/parcels/my`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        if (res.status === 401) {
          logout()
          navigate('/')
          return
        }
        const data = await res.json()
        if (!data.success) throw new Error(data.message || 'Failed to load parcels')
        setParcels(data.parcels || [])
      } catch (err) {
        setError('Unable to load your parcels. Please try again.')
      } finally {
        setLoading(false)
      }
    }
    fetchParcels()
  }, [token, logout, navigate])

  // Filter at render — not stored in state
  const filtered = activeFilter === 'All'
    ? parcels
    : parcels.filter(p => p.status === activeFilter)

  async function handleCancel(trackingId) {
    const parcel = parcels.find(p => p.trackingId === trackingId)
    if (!parcel) return
    try {
      const res = await fetch(`${API_BASE}/api/v1/parcels/${parcel._id}/cancel`, {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${token}` },
      })
      if (res.status === 401) { logout(); navigate('/'); return }
      const data = await res.json()
      if (!data.success) throw new Error(data.message || 'Cancel failed')
      // Update only that parcel in local state from response
      setParcels(prev => prev.map(p => p._id === parcel._id ? data.parcel : p))
    } catch (err) {
      alert(err.message || 'Failed to cancel parcel.')
    }
  }

  return (
    <div className="my-parcels-page">
      <div className="my-parcels-content">
        <div className="my-parcels-header">
          <h1 className="my-parcels-title">My Parcels</h1>
          <div className="filter-chips" role="group" aria-label="Filter by status">
            {FILTERS.map(f => (
              <button
                key={f}
                className={`filter-chip${activeFilter === f ? ' active' : ''}`}
                onClick={() => setActiveFilter(f)}
              >
                {f === 'All' ? 'All' : f}
              </button>
            ))}
          </div>
        </div>

        {loading && <LoadingSpinner />}

        {!loading && error && (
          <p className="error-message">{error}</p>
        )}

        {!loading && !error && filtered.length === 0 && (
          <div className="empty-state">
            <p>
              {activeFilter === 'All'
                ? "You haven't booked any parcels yet."
                : `No parcels with status "${activeFilter}".`}
            </p>
            <Link to="/book">Book your first parcel →</Link>
          </div>
        )}

        {!loading && !error && filtered.length > 0 && (
          <div className="parcel-list">
            {filtered.map(parcel => (
              <ParcelCard
                key={parcel._id}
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
      <Footer />
    </div>
  )
}
