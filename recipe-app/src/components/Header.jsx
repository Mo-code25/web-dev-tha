"use client"

import { useState } from "react"
import { NavLink, useNavigate } from "react-router-dom"
import "./Header.css"

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const navigate = useNavigate()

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

        {/* Right section - Navigation */}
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
        </div>
      </div>
    </header>
  )
}

export default Header
