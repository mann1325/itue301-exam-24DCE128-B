import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import { useScrollReveal } from '../hooks/useScrollReveal'

const STEPS = [
  { n: 1, title: 'Enter Details',   desc: 'Choose your origin hub and destination city.' },
  { n: 2, title: 'Pick a Service',  desc: 'Standard or Express delivery.' },
  { n: 3, title: 'Confirm Booking', desc: 'Review your parcel and pricing.' },
  { n: 4, title: 'Hub Dispatch',    desc: 'Your parcel reaches the sorting hub.' },
  { n: 5, title: 'In Transit',      desc: "Follow your parcel's journey." },
  { n: 6, title: 'Delivered',       desc: 'Safe arrival at destination.' },
]

const FAQS = [
  { q: 'How do I book a parcel?',                   a: 'Register or log in, go to Book a Parcel, and fill in the form with your hub, destination, weight and service type.' },
  { q: 'What is the difference between Standard and Express?', a: 'Express is 1.5× the price and receives priority handling at the hub.' },
  { q: 'How is pricing calculated?',                a: '₹50 base + ₹20 per kg, multiplied by the service type (1× Standard, 1.5× Express).' },
  { q: 'Can I cancel a booking?',                   a: "Yes — while the parcel status is 'booked', you can cancel from My Parcels." },
  { q: 'How do I become a delivery agent?',         a: 'Agent accounts are created by administrators. Contact your hub manager.' },
  { q: 'What are the weight limits?',               a: '0.1 kg to 30 kg per parcel.' },
]

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false)
  const answerRef = useRef(null)
  const [height, setHeight] = useState(0)

  function toggle() {
    if (!open && answerRef.current) {
      setHeight(answerRef.current.scrollHeight)
    }
    setOpen(o => !o)
  }

  return (
    <div className={`faq-item${open ? ' open' : ''}`}>
      <button className="faq-question" onClick={toggle} aria-expanded={open}>
        {q}
        <span className="faq-icon">+</span>
      </button>
      <div
        className="faq-answer"
        style={{ maxHeight: open ? `${height}px` : 0 }}
      >
        <div className="faq-answer-inner" ref={answerRef}>{a}</div>
      </div>
    </div>
  )
}

export default function HomePage() {
  const [trackingVal, setTrackingVal] = useState('')
  const [trackingMsg, setTrackingMsg] = useState('')

  const howRef    = useScrollReveal()
  const stepsRef  = useScrollReveal()
  const svcRef    = useScrollReveal()
  const faqRef    = useScrollReveal()

  function handleTrack(e) {
    e.preventDefault()
    if (trackingVal.trim()) {
      setTrackingMsg(trackingVal.trim())
    }
  }

  return (
    <div className="home-page">

      {/* ── HERO ── */}
      <section className="home-hero">
        <p className="home-hero-eyebrow fade-up-1">Courier &amp; Logistics</p>
        <h1 className="home-hero-headline fade-up-2">
          Every parcel has a journey.<br />
          <em>Make yours effortless.</em>
        </h1>
        <p className="home-hero-sub fade-up-3">
          Book parcels online, track them in real time, and get them delivered safely across India.
        </p>
        <div className="home-hero-cta fade-up-4">
          <Link to="/register" className="btn btn-blue">
            Book a Parcel <span className="arr">→</span>
          </Link>
          <a href="#tracking" className="btn btn-line-cream">
            Track Your Parcel
          </a>
        </div>

        {/* Animated delivery scene */}
        <div className="delivery-scene" aria-hidden="true">
          <svg width="400" height="160" viewBox="0 0 400 160" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Route arc */}
            <path
              d="M 40 130 Q 200 20 360 130"
              stroke="rgba(255,255,235,0.25)"
              strokeWidth="2"
              strokeDasharray="6 5"
              fill="none"
            />
            {/* Left pin */}
            <g transform="translate(28,118)">
              <circle cx="12" cy="12" r="12" fill="var(--orange)" stroke="rgba(255,255,235,0.4)" strokeWidth="1.5"/>
              <circle cx="12" cy="12" r="4" fill="var(--ink)"/>
            </g>
            {/* Right pin */}
            <g transform="translate(348,118)">
              <circle cx="12" cy="12" r="12" fill="var(--mint)" stroke="rgba(255,255,235,0.4)" strokeWidth="1.5"/>
              <circle cx="12" cy="12" r="4" fill="var(--ink)"/>
            </g>
            {/* Moving parcel */}
            <g className="parcel-mover" transform="translate(28,118)">
              <rect x="-14" y="-14" width="28" height="28" rx="5" fill="var(--orange)" stroke="var(--ink)" strokeWidth="2"/>
              <line x1="-14" y1="0" x2="14" y2="0" stroke="var(--ink)" strokeWidth="1.5"/>
              <line x1="0" y1="-14" x2="0" y2="14" stroke="var(--ink)" strokeWidth="1.5"/>
            </g>
          </svg>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="how-it-works" id="how-it-works">
        <div ref={howRef} className="reveal">
          <p className="mono-label section-eyebrow">The process</p>
          <h2 className="section-title">How it works</h2>
        </div>
        <div ref={stepsRef} className="steps-grid reveal-stagger">
          {STEPS.map(s => (
            <div key={s.n} className="step-card">
              <div className="step-num-badge">{s.n}</div>
              <h3 className="step-card-title">{s.title}</h3>
              <p className="step-card-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="services-section" id="services">
        <div ref={svcRef} className="reveal">
          <p className="mono-label section-eyebrow">What we offer</p>
          <h2 className="section-title">Service levels</h2>
        </div>
        <div className="services-cards reveal-stagger">
          {/* Standard */}
          <div className="svc-card svc-standard">
            <div className="svc-standard-top-bar" />
            <h3 className="svc-title">Standard Delivery</h3>
            <p className="svc-desc">Reliable door-to-hub delivery at an affordable rate.</p>
            <code className="svc-price">₹50 + ₹20/kg</code>
            <Link to="/register" className="svc-cta">Get Started →</Link>
          </div>

          {/* Express */}
          <div className="svc-card svc-express">
            <span className="svc-multiplier-badge">1.5× multiplier</span>
            <h3 className="svc-title">Express Delivery</h3>
            <p className="svc-desc">Priority handling and faster transit for urgent parcels.</p>
            <code className="svc-price">(₹50 + ₹20/kg) × 1.5</code>
            <Link to="/register" className="svc-cta">Get Started →</Link>
          </div>
        </div>
      </section>

      {/* ── TRACKING TEASER ── */}
      <section className="tracking-section" id="tracking">
        <h2 className="section-title">Check your tracking ID</h2>
        <p className="tracking-sub">Enter your tracking ID to check shipment status.</p>
        <form className="tracking-row" onSubmit={handleTrack}>
          <input
            className="tracking-field"
            type="text"
            placeholder="e.g. SP-ABC12345"
            value={trackingVal}
            onChange={e => { setTrackingVal(e.target.value); setTrackingMsg('') }}
            aria-label="Tracking ID"
          />
          <button type="submit" className="btn btn-blue sm">Track</button>
        </form>
        {trackingMsg && (
          <p className="tracking-result">
            Log in to view full tracking details for <strong>{trackingMsg}</strong>.{' '}
            <Link to="/login">Log in →</Link>
          </p>
        )}
      </section>

      {/* ── FAQ ── */}
      <section className="faq-section" id="faq">
        <div ref={faqRef} className="reveal">
          <p className="mono-label section-eyebrow">Help</p>
          <h2 className="section-title">Common questions</h2>
        </div>
        <div className="faq-list">
          {FAQS.map((item, i) => <FaqItem key={i} q={item.q} a={item.a} />)}
        </div>
      </section>

      <Footer />
    </div>
  )
}
