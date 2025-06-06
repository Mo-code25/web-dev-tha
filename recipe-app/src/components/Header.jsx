"use client"

import { useState } from "react"
import { NavLink, useNavigate } from "react-router-dom"
import "./Header.css"
import { useAdminAuth } from "../context/AdminAuthContext"
import AdminLoginModal from "./AdminLoginModal"

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [loginModalOpen, setLoginModalOpen] = useState(false)
  const navigate = useNavigate()

  const { auth, logout } = useAdminAuth()

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim() !== "") {
      navigate(`/search?query=${encodeURIComponent(searchQuery.trim())}`)
    }
  }

  return (
    <header className="header">
      <div className="header-container">
        {/* Left section - Logo */}
        <div className="logo-section">
          <NavLink to="/" className="logo-container">
            <img src="/hat-logo.png" alt="Recipy Logo" className="logo-img" />
            <h1 className="site-title">Recipy</h1>
          </NavLink>
        </div>

        {/* Center section - Search */}
        <div className="search-section">
          <div className="search-container">
            <form onSubmit={handleSearch} className="search-bar">
              <input
                type="text"
                placeholder="Search a recipe..."
                className="search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit" className="search-btn">
                Search
              </button>
            </form>
          </div>
        </div>

        {/* Right section - Navigation + Admin */}
        <div className="nav-section">
          <nav className={`main-nav ${menuOpen ? "open" : ""}`}>
            <ul className="nav-list">
              <li>
                <NavLink to="/recipes" className={({ isActive }) => (isActive ? "active" : "")}>
                  Recipes
                </NavLink>
              </li>
              <li>
                <NavLink to="/add" className={({ isActive }) => (isActive ? "active" : "")}>
                  Add Recipe
                </NavLink>
              </li>
              <li>
                <NavLink to="/favorites" className={({ isActive }) => (isActive ? "active" : "")}>
                  Favorites
                </NavLink>
              </li>
            </ul>
          </nav>

          <button className="burger" onClick={() => setMenuOpen(!menuOpen)}>
            ☰
          </button>

          <div className="admin-controls">
            {!auth ? (
              <button
                className="admin-login-btn"
                onClick={() => setLoginModalOpen(true)}
              >
                Admin
              </button>
            ) : (
              <>
                <span className="admin-welcome">{auth.username}</span>
                <button className="admin-logout-btn" onClick={logout}>
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      <AdminLoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
      />
    </header>
  )
}

export default Header

