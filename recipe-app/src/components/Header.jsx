"use client"

import { useState } from "react"
import { NavLink , Link } from "react-router-dom"
import "./Header.css"

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  const handleSearch = (e) => {
    e.preventDefault()
    alert(searchQuery + " result")
  }

  return (
    <header className="header">
      <div className="header-container">
        <div className="left-section">
        <NavLink to="/" className="site-title-link"> </ NavLink>
          <h1 className="site-title  text-decoration: none;">GreenFork</h1>
         
          <svg className="leaf-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
            <path d="M272 96c-78.6 0-145.1 51.5-167.7 122.5c33.6-17 71.5-26.5 111.7-26.5l88 0c8.8 0 16 7.2 16 16s-7.2 16-16 16l-16 0-72 0s0 0 0 0c-16.6 0-32.7 1.9-48.3 5.4c-25.9 5.9-49.9 16.4-71.4 30.7c0 0 0 0 0 0C38.3 298.8 0 364.9 0 440l0 16c0 13.3 10.7 24 24 24s24-10.7 24-24l0-16c0-48.7 20.7-92.5 53.8-123.2C121.6 392.3 190.3 448 272 448l1 0c132.1-.7 239-130.9 239-291.4c0-42.6-7.5-83.1-21.1-119.6c-2.6-6.9-12.7-6.6-16.2-.1C455.9 72.1 418.7 96 376 96L272 96z" />
          </svg>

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
        </div>

        <button className="burger" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>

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
    </header>
  )
}

export default Header
