import React from 'react'

export default function AboutPage() {
  return (
    <div className="panel">
      <h2>About VoteHub</h2>
      <p>
        VoteHub is a modern online voting interface designed for simplicity,
        accessibility, and trust. This UI is built with React and can be paired
        with any backend or smart contract system.
      </p>

      <h3>Why VoteHub?</h3>
      <ul>
        <li>🔐 Secure authentication and vote tracking</li>
        <li>📊 Clear and responsive UI for any device</li>
        <li>⚡ Fast voting flow with instant feedback</li>
        <li>🧩 Easy to extend with real backend logic</li>
      </ul>

      <h3>Next steps</h3>
      <p>
        Connect this UI to a voting API, add real authentication, and store votes
        in a database  for a production-ready system.
      </p>
    </div>
  )
}
