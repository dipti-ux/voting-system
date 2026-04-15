import React, { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function LoginPage() {
  const { login, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState(null)

  const from = location.state?.from?.pathname || '/vote'

  if (isAuthenticated) {
    return <Navigate to="/" replace />
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError(null)
    setSubmitted(true)

    try {
      const loggedIn = await login({ email, password })
      const destination = loggedIn?.role === 'admin' ? '/admin' : from
      navigate(destination, { replace: true })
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
            <span className="eyebrow">Welcome back</span>
            <h2>Sign in to continue to your ballot.</h2>
          </div>
          <p>
            Use your registered email and password to access the voting dashboard. Admin users will be redirected to the admin area automatically.
          </p>
          <div className="authHint">
            <strong>After login:</strong> you will be sent to the page you were trying to reach, or straight to voting.
          </div>

          <form className="form" onSubmit={handleSubmit}>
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
                placeholder="Enter your password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </label>

            <div className="buttonRow">
              <button className="primary" type="submit">
                Sign in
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
              <strong>Logged in!</strong> Redirecting...
            </div>
          ) : null}
        </section>

        <aside className="authAside">
          <div className="asideCard">
            <h3>Account access</h3>
            <p>Each voter gets one account and one ballot flow, which helps keep the process straightforward.</p>
          </div>
          <div className="asideCard">
            <h3>Need a new account?</h3>
            <p>
              Register first if you have not signed up yet. The voting page becomes available as soon as your account is created.
            </p>
          </div>
        </aside>
      </div>
    </div>
  )
}
