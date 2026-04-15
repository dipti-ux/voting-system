import { Outlet, useLocation } from 'react-router-dom'
import '../Style/Homepage.css'
import Navbar from './Navbar'

export default function Layout() {
  const location = useLocation()

  return (
    <div className="homepage">
      <Navbar />

      <main className="mainContent">
        <div key={location.pathname} className="pageWrapper">
          <Outlet />
        </div>
      </main>

      <footer className="footer">
        <span>Copyright {new Date().getFullYear()} VoteHub. Secure digital elections with a calmer interface.</span>
      </footer>
    </div>
  )
}
