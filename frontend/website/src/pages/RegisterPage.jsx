import React, { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function RegisterPage() {
  const { register, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [submitted, setSubmitted] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)

  if (isAuthenticated) {
    return <Navigate to="/" replace />
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError(null)
    setSubmitted(true)

    try {
      await register({ name, email, password })
      navigate('/vote', { replace: true })
    } catch (err) {
      setError(err.message)
      setSubmitted(false)
    }
  }

  return (
    <div className="panel compactPanel">
      <div className="authShell">
        <section className="authIntro">
          <div>
            <span className="eyebrow">New voter setup</span>
            <h2>Create your voting account.</h2>
          </div>
          <p>
            Register once to access the ballot, track your voting status, and move through elections with a simpler interface.
          </p>

          <form className="form" onSubmit={handleSubmit}>
            <label>
              Full name
              <input
                type="text"
                placeholder="Your full name"
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </label>
            <label>
              Email
              <input
                type="email"
                placeholder="you@example.com"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </label>
            <label>
              Password
              <input
                type="password"
                placeholder="Create a secure password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </label>
            <div className="buttonRow">
              <button className="primary" type="submit">
                Create account
              </button>
            </div>
          </form>

          {error ? (
            <div className="formMessage error">
              <strong>Error:</strong> {error}
            </div>
          ) : null}

          {submitted && !error ? (
            <div className="formMessage success">
              <strong>All set!</strong> Your account has been created.
            </div>
          ) : null}
        </section>

        <aside className="authAside">
          <div className="asideCard">
            <h3>What you get</h3>
            <ul className="checkList">
              <li>Quick access to live elections</li>
              <li>Simple one-vote confirmation flow</li>
              <li>A cleaner dashboard experience after signup</li>
            </ul>
          </div>
          <div className="asideCard">
            <h3>Tip</h3>
            <p>Use the same email address you expect to log in with during election day so the process stays smooth.</p>
          </div>
        </aside>
      </div>
    </div>
  )
}
