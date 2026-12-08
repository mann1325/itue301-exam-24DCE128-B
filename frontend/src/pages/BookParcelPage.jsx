import { useEffect, useRef, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import Footer from '../components/Footer'
import { API_BASE } from '../api'

export default function BookParcelPage() {
  const { token } = useAuth()

  const [hubs, setHubs] = useState([])
  const [hubsLoading, setHubsLoading] = useState(true)
  const [hubsError, setHubsError] = useState('')

  const [originHub, setOriginHub] = useState('')
  const [destCity, setDestCity] = useState('')
  const [weight, setWeight] = useState('')
  const [service, setService] = useState('standard')

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [successParcel, setSuccessParcel] = useState(null)

  // Pulse animation state
  const [pulsing, setPulsing] = useState(false)
  const prevEstimate = useRef(null)

  // Load hubs
  useEffect(() => {
    async function fetchHubs() {
      try {
        const res = await fetch(`${API_BASE}/api/v1/hubs`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        const data = await res.json()
        if (!data.success) throw new Error(data.message || 'Failed to load hubs')
        setHubs((data.hubs || []).filter(h => h.isOperational))
      } catch (err) {
        setHubsError(err.message || 'Failed to load hubs')
      } finally {
        setHubsLoading(false)
      }
    }
    fetchHubs()
  }, [token])

  // Live estimate — derived at render, not stored in state
  function calcEstimate() {
    const w = parseFloat(weight)
    if (!w || w < 0.1 || w > 30 || !originHub || !destCity.trim()) return null
    return Math.round((50 + 20 * w) * (service === 'express' ? 1.5 : 1))
  }

  const estimate = calcEstimate()

  // Pulse when estimate changes
  useEffect(() => {
    if (estimate !== null && estimate !== prevEstimate.current) {
      prevEstimate.current = estimate
      setPulsing(true)
      const t = setTimeout(() => setPulsing(false), 350)
      return () => clearTimeout(t)
    }
  }, [estimate])

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSuccessParcel(null)

    const w = parseFloat(weight)
    if (!originHub) { setError('Please select an origin hub.'); return }
    if (!destCity.trim()) { setError('Please enter a destination city.'); return }
    if (!w || w < 0.1 || w > 30) { setError('Weight must be between 0.1 and 30 kg.'); return }

    setLoading(true)
    try {
      const res = await fetch(`${API_BASE}/api/v1/parcels`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          originHubId: originHub,
          destinationCity: destCity.trim(),
          weightKg: w,
          serviceType: service,
        }),
      })
      const data = await res.json()
      if (!data.success) throw new Error(data.message || 'Booking failed')
      setSuccessParcel(data.parcel)
      // Reset form
      setOriginHub('')
      setDestCity('')
      setWeight('')
      setService('standard')
    } catch (err) {
      setError(err.message || 'Booking failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  function handleBookAnother() {
    setSuccessParcel(null)
    setError('')
  }

  return (
    <div className="book-page">
      <div className="book-page-content">
        <div className="book-panel">
          <div className="book-panel-header">
            <h1 className="book-panel-title">Book a Parcel</h1>
            <div className={`estimate-pill${pulsing ? ' pulse' : ''}`}>
              {estimate !== null ? `₹${estimate}` : '₹--'}
            </div>
          </div>

          {hubsError && <p className="form-error" style={{ marginBottom: 16 }}>{hubsError}</p>}

          <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Origin Hub */}
            <div className="form-group">
              <label htmlFor="origin-hub">Origin Hub</label>
              {hubsLoading ? (
                <p style={{ fontSize: 13, color: 'var(--mute)' }}>Loading hubs…</p>
              ) : (
                <select
                  id="origin-hub"
                  className="form-select"
                  value={originHub}
                  onChange={e => setOriginHub(e.target.value)}
                  required
                >
                  <option value="">Select a hub…</option>
                  {hubs.map(hub => (
                    <option key={hub._id} value={hub._id}>
                      {hub.name} — {hub.city}
                    </option>
                  ))}
                </select>
              )}
            </div>

            {/* Destination */}
            <div className="form-group">
              <label htmlFor="dest-city">Destination City</label>
              <input
                id="dest-city"
                className="form-input"
                type="text"
                value={destCity}
                onChange={e => setDestCity(e.target.value)}
                placeholder="e.g. Mumbai"
                required
              />
            </div>

            {/* Weight */}
            <div className="form-group">
              <label htmlFor="weight">Weight (kg)</label>
              <input
                id="weight"
                className="form-input"
                type="number"
                min="0.1"
                max="30"
                step="0.1"
                value={weight}
                onChange={e => setWeight(e.target.value)}
                placeholder="e.g. 2.5"
                required
              />
            </div>

            {/* Service Type */}
            <div className="form-group">
              <label>Service Type</label>
              <div className="radio-cards">
                <label
                  className={`radio-card${service === 'standard' ? ' selected' : ''}`}
                  htmlFor="svc-standard"
                >
                  <input
                    id="svc-standard"
                    type="radio"
                    name="service"
                    value="standard"
                    checked={service === 'standard'}
                    onChange={() => setService('standard')}
                  />
                  <span className="radio-card-label">Standard</span>
                  <span className="radio-card-sub">3–5 business days</span>
                </label>
                <label
                  className={`radio-card${service === 'express' ? ' selected' : ''}`}
                  htmlFor="svc-express"
                >
                  <input
                    id="svc-express"
                    type="radio"
                    name="service"
                    value="express"
                    checked={service === 'express'}
                    onChange={() => setService('express')}
                  />
                  <span className="radio-card-label">Express</span>
                  <span className="radio-card-sub">1–2 business days</span>
                </label>
              </div>
            </div>

            {error && <p className="form-error">{error}</p>}

            <button type="submit" className="btn-full" disabled={loading}>
              {loading ? 'Booking…' : 'Book Parcel'}
            </button>
          </form>

          {successParcel && (
            <div className="success-box">
              <p className="tracking-id">
                Tracking ID: <span>{successParcel.trackingId}</span>
              </p>
              <p style={{ fontSize: 13, color: 'var(--ink2)' }}>
                Your parcel has been booked successfully. Charge: ₹{successParcel.charge}
              </p>
              <button className="btn-link" onClick={handleBookAnother}>
                Book Another
              </button>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  )
}
