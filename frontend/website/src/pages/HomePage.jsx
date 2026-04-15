import React from 'react'
import { Link } from 'react-router-dom'

export default function HomePage() {
  return (
    <div className="panel widePanel immersivePanel heroPanel">
      <section>
        <span className="eyebrow">Election platform</span>
        <h1>Vote with clarity, confidence, and one clean workflow.</h1>
        <p className="heroLead">
          VoteHub turns your current voting system into a friendlier experience for voters and admins.
          The flow stays simple: sign in, review candidates, cast one secure vote, and track results.
        </p>

        <div className="heroActions">
          <Link to="/vote" className="primary">
            Cast your vote
          </Link>
          <Link to="/register" className="secondary">
            Create account
          </Link>
        </div>

        <div className="heroGrid">
          <article className="heroCard">
            <span className="metricValue">01</span>
            <h3>Fast onboarding</h3>
            <p>New voters can register in a few fields and reach the ballot without extra clutter.</p>
          </article>
          <article className="heroCard">
            <span className="metricValue">02</span>
            <h3>Single-vote protection</h3>
            <p>The interface clearly shows status so users understand when a ballot is final.</p>
          </article>
          <article className="heroCard">
            <span className="metricValue">03</span>
            <h3>Admin ready</h3>
            <p>Results and election controls stay in the same product experience for staff users.</p>
          </article>
        </div>
      </section>

      <aside className="highlightPanel">
        <span className="eyebrow">Why this works</span>
        <h3>Built for real voting moments</h3>
        <p>
          The new frontend focuses on trust signals, readable spacing, and fewer confusing steps during election day.
        </p>
        <ul>
          <li>Responsive layout that stays usable on phones and laptops</li>
          <li>Clear call-to-action buttons for login, registration, and voting</li>
          <li>Consistent visual language across public and admin pages</li>
          <li>Space for your backend-driven candidate and result data</li>
        </ul>
        <div className="infoCard">
          <h3>Suggested flow</h3>
          <p>Register, sign in, review candidates, confirm the ballot, and let admins monitor turnout from one dashboard.</p>
        </div>
      </aside>
    </div>
  )
}
