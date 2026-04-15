import React, { useState } from 'react'
import '../Style/Homepage.css'

const navItems = [
  { key: 'home', label: 'Home' },
  { key: 'vote', label: 'Vote Now' },
  { key: 'login', label: 'Login' },
  { key: 'register', label: 'Register' },
  { key: 'about', label: 'About' },
]

const Homepage = () => {
  const [active, setActive] = useState('home')

  const renderContent = () => {
    switch (active) {
      case 'vote':
        return (
          <div className="panel">
            <h2>Ready to vote?</h2>
            <p>Choose your preferred candidate and make your voice count.</p>
            <button className="primary" type="button">
              Start Voting
            </button>
          </div>
        )
      case 'login':
        return (
          <div className="panel">
            <h2>Login</h2>
            <p>Enter your credentials to access the voting dashboard.</p>
            <form className="form">
              <label>
                Email
                <input type="email" placeholder="you@example.com" />
              </label>
              <label>
                Password
                <input type="password" placeholder="••••••••" />
              </label>
              <button className="primary" type="button">
                Sign in
              </button>
            </form>
          </div>
        )
      case 'register':
        return (
          <div className="panel">
            <h2>Register</h2>
            <p>Create an account to participate in elections.</p>
            <form className="form">
              <label>
                Full name
                <input type="text" placeholder="Your name" />
              </label>
              <label>
                Email
                <input type="email" placeholder="you@example.com" />
              </label>
              <label>
                Password
                <input type="password" placeholder="••••••••" />
              </label>
              <button className="primary" type="button">
                Create account
              </button>
            </form>
          </div>
        )
      case 'about':
        return (
          <div className="panel">
            <h2>About</h2>
            <p>
              VoteHub is a modern and secure online voting platform designed to make elections
simple, transparent, and accessible from anywhere. The system allows voters to
participate in elections digitally while maintaining fairness and security.
            </p>
            <p>
              Our goal is to eliminate traditional voting challenges such as long queues,
manual counting errors, and limited accessibility by providing a fast and
reliable digital solution.
            </p>
            <h3>Key Features</h3>
<ul>
  <li>🗳 Secure digital voting</li>
  <li>🔐 One vote per registered voter</li>
  <li>⚡ Fast and transparent result calculation</li>
  <li>📱 Accessible from any device</li>
</ul>

<h3>Technology Used</h3>
<p>
This project is built using modern web technologies including React, Vite,
and responsive UI design to provide a smooth and user-friendly experience.
</p>

          </div>
        )
      default:
        return (
          <div className="panel">
            <h1>Welcome to VoteHub</h1>
            <p>Select one of the options above to get started.</p>
          </div>
        )
    }
  }

  return (
    <div className="homepage">
      <header className="navbar">
        <div className="logo">
          Vote<span className="logoAccent">Hub</span>
        </div>
        <nav className="nav">
          {navItems.map((item) => (
            <button
              key={item.key}
              type="button"
              className={"navItem " + (active === item.key ? 'active' : '')}
              onClick={() => setActive(item.key)}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="mainContent">{renderContent()}</main>

      <footer className="footer">
        <span>© {new Date().getFullYear()} VoteHub </span>
      </footer>
    </div>
  )
}

export default Homepage
