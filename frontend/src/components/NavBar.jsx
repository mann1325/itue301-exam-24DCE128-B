import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function NavBar() {
  const { customer, token, role, logout } = useAuth()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  // Pages with green hero — keep nav transparent + cream text until scroll
  const onDarkHero = !scrolled && pathname === '/'

  useEffect(() => {
    function onScroll() { setScrolled(window.scrollY > 60) }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function handleLogout() { logout(); setMenuOpen(false) }
  function closeMenu() { setMenuOpen(false) }

  const navClass = [
    'navbar',
    scrolled ? 'scrolled' : '',
    onDarkHero ? 'navbar-on-dark' : '',
  ].filter(Boolean).join(' ')

  const logoClass = onDarkHero ? 'navbar-logo navbar-logo-dark' : 'navbar-logo'

  return (
    <>
      <nav className={navClass}>
        <Link to="/" className={logoClass}>SwiftParcel</Link>

        {/* Centre links — desktop */}
        <div className="navbar-center">
          {token ? (
            <>
              <NavLink to="/book" className={({ isActive }) => isActive ? 'active' : ''}>Book a Parcel</NavLink>
              <NavLink to="/my-parcels" className={({ isActive }) => isActive ? 'active' : ''}>My Parcels</NavLink>
              {role === 'agent' && (
                <NavLink to="/agent" className={({ isActive }) => isActive ? 'active' : ''}>Agent Panel</NavLink>
              )}
            </>
          ) : (
            <>
              <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>Home</NavLink>
              <a href="/#services">Services</a>
              <a href="/#how-it-works">How It Works</a>
              <a href="/#tracking">Track</a>
            </>
          )}
        </div>

        {/* Right — desktop */}
        <div className="navbar-right">
          {token ? (
            <>
              <span className="navbar-user-name">{customer?.name}</span>
              <button className="btn-logout-nav" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-line sm">Log in</Link>
              <Link to="/register" className="btn btn-blue sm">Get Started <span className="arr">→</span></Link>
            </>
          )}
          <button
            className={`navbar-hamburger${menuOpen ? ' open' : ''}`}
            aria-label="Toggle menu"
            onClick={() => setMenuOpen(o => !o)}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* Scrim */}
      <div
        className={`navbar-mobile-scrim${menuOpen ? ' open' : ''}`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      {/* Mobile slide-in menu */}
      <div className={`navbar-mobile-menu${menuOpen ? ' open' : ''}`}>
        {token ? (
          <>
            <NavLink to="/book" onClick={closeMenu}>Book a Parcel</NavLink>
            <NavLink to="/my-parcels" onClick={closeMenu}>My Parcels</NavLink>
            {role === 'agent' && <NavLink to="/agent" onClick={closeMenu}>Agent Panel</NavLink>}
            <span style={{ fontSize: 13, color: 'var(--mute)', padding: '4px 0' }}>{customer?.name}</span>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
            <a href="/#services" onClick={closeMenu}>Services</a>
            <a href="/#how-it-works" onClick={closeMenu}>How It Works</a>
            <a href="/#tracking" onClick={closeMenu}>Track</a>
            <Link to="/login" onClick={closeMenu}>Log in</Link>
            <Link to="/register" onClick={closeMenu} style={{ fontWeight: 700 }}>Get Started →</Link>
          </>
        )}
      </div>
    </>
  )
}
