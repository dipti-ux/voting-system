import { Link, Outlet } from 'react-router-dom'
import '../../Style/Homepage.css'

export default function AdminLayout() {
  return (
    <div className="panel widePanel immersivePanel">
      <span className="eyebrow">Admin control</span>
      <h2>Admin dashboard</h2>
      <p style={{ marginTop: '0.9rem' }}>Use the links below to manage elections and view live results.</p>

      <nav className="adminNav">
        <Link to="/admin" className="secondary">
          Overview
        </Link>
        <Link to="/admin/elections" className="secondary">
          Manage elections
        </Link>
        <Link to="/admin/results" className="secondary">
          Results
        </Link>
      </nav>

      <div className="adminContent">
        <Outlet />
      </div>
    </div>
  )
}
