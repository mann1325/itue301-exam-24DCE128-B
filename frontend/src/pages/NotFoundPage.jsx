import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="not-found-page">
      <p className="not-found-404">404</p>
      <p className="not-found-msg">Page not found</p>
      <Link to="/" className="btn btn-lav" style={{ marginTop: 8 }}>← Back to home</Link>
    </div>
  )
}
