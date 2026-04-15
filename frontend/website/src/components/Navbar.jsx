import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import '../Style/Homepage.css'
import { useAuth } from '../contexts/AuthContext'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const { user, isAuthenticated, isAdmin, logout } = useAuth()

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/vote', label: 'Vote Now' },
    { path: '/about', label: 'About' },
  ]

  if (isAdmin) {
    navItems.push({ path: '/admin', label: 'Admin' })
  }

  if (!isAuthenticated) {
    navItems.push({ path: '/login', label: 'Login' })
    navItems.push({ path: '/register', label: 'Register' })
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <header className="navbar">
      <div className="logo">
        <span className="logoTitle">
          Vote<span className="logoAccent">Hub</span>
        </span>
        <span className="logoTagline">Trusted civic voting portal</span>
      </div>

      <button
        type="button"
        className={`hamburger ${open ? 'open' : ''}`}
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
      >
        <span />
        <span />
        <span />
      </button>

      <nav className={`nav ${open ? 'open' : ''}`}>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) => `navItem ${isActive ? 'active' : ''}`}
            onClick={() => setOpen(false)}
          >
            {item.label}
          </NavLink>
        ))}
        {isAuthenticated ? (
          <span className="navItem accountItem">
            {user?.email}
          </span>
        ) : null}

        {isAuthenticated ? (
          <button
            type="button"
            className="navItem"
            onClick={() => {
              setOpen(false)
              handleLogout()
            }}
          >
            Logout
          </button>
        ) : null}
      </nav>

      {open ? <div className="navBackdrop" onClick={() => setOpen(false)} /> : null}
    </header>
  )
}
