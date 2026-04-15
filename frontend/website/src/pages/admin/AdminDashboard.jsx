import { useAuth } from '../../contexts/AuthContext'

export default function AdminDashboard() {
  const { user } = useAuth()

  return (
    <div className="adminContent">
      <h3>Welcome, {user?.email ?? 'Admin'}.</h3>
      <p>Quick stats for the current election cycle.</p>

      <div className="adminCards">
        <article className="statCard">
          <span className="metricValue">142</span>
          <span className="metricLabel">Total voters</span>
        </article>
        <article className="statCard">
          <span className="metricValue">01</span>
          <span className="metricLabel">Active elections</span>
        </article>
        <article className="statCard">
          <span className="metricValue">98</span>
          <span className="metricLabel">Votes cast</span>
        </article>
      </div>

      <div className="timelineGrid">
        <article className="timelineCard">
          <h3>What to monitor</h3>
          <ul className="adminList">
            <li>Turnout progress during the live election window</li>
            <li>Candidate configuration before voting opens</li>
            <li>Result visibility once the ballot period closes</li>
          </ul>
        </article>
        <article className="timelineCard">
          <h3>Next admin steps</h3>
          <p>Use the navigation above to manage elections or review incoming results from the backend.</p>
        </article>
      </div>
    </div>
  )
}
