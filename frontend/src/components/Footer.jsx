import { Link } from 'react-router-dom'

export default function Footer() {
  function scrollTop() { window.scrollTo({ top: 0, behavior: 'smooth' }) }

  return (
    <footer className="site-footer">
      <div className="footer-grid">
        {/* Left */}
        <div>
          <p className="footer-brand-name">SwiftParcel</p>
          <p className="footer-tagline">Book, track and deliver parcels across India.</p>
        </div>

        {/* Centre */}
        <div>
          <p className="footer-nav-heading">Navigation</p>
          <ul className="footer-nav-list">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/register">Register</Link></li>
            <li><Link to="/book">Book a Parcel</Link></li>
            <li><Link to="/my-parcels">My Parcels</Link></li>
          </ul>
        </div>

        {/* Right */}
        <div>
          <p className="footer-right-label">CHARUSAT ITUE301</p>
          <p className="footer-right-sub">Advanced Web Development</p>
        </div>
      </div>

      <div className="footer-bottom">
        <span className="footer-copy">© {new Date().getFullYear()} SwiftParcel</span>
        <button className="footer-top-btn" onClick={scrollTop}>Back to top ↑</button>
      </div>
    </footer>
  )
}
