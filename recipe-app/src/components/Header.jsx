import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import './Header.css'; 

function Header() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="header">
            <button className="burger" onClick={() => setMenuOpen(!menuOpen)}>
                ☰
            </button>
            <nav className={`nav ${menuOpen ? 'open' : ''}`}>
                <ul className="nav-list">
                    <li><NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''} end>Home</NavLink></li>
                    <li><NavLink to="/recipes" className={({ isActive }) => isActive ? 'active' : ''}>Recipes</NavLink></li>
                    {/* New Link to Add Recipe */}
                    <li><NavLink to="/add_recipes" className={({ isActive }) => isActive ? 'active' : ''}>Add New Recipe</NavLink></li>
                </ul>
            </nav>
        </header>
    );
}

export default Header;