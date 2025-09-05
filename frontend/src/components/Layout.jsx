import { Link, useLocation } from 'react-router-dom'
import './layout.css'

export default function Layout({ children }) {
  const { pathname } = useLocation()
  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand">
          <img src="/logo.svg" alt="DengueTect" className="brand-logo" />
          <span className="brand-title">DengueTect</span>
        </div>
      </header>

      <main className="app-main">
        <div className="phone-frame">
          {children}
        </div>
      </main>

      <nav className="app-bottom">
        <Link className={`nav-btn ${pathname==='/'?'active':''}`} to="/">
          <span className="icon check">✔</span>
        </Link>
        <Link className={`nav-btn ${pathname.startsWith('/report')?'active':''}`} to="/report">
          <span className="icon camera">📷</span>
        </Link>
        <Link className={`nav-btn ${pathname.startsWith('/profile')?'active':''}`} to="/profile">
          <span className="icon user">👤</span>
        </Link>
      </nav>
    </div>
  )
}
