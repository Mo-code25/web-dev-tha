"use client"

import { useState, useEffect } from "react"
import { fetchRecipes } from "../api/recipes"
import RecipeCard from "../components/RecipeCard"
import "../styles/App.css"

function HomePage() {
  const [recipes, setRecipes] = useState([])
  const [filters, setFilters] = useState({
    diet: [],
    allergies: [],
    cuisine: [],
    types: [],
  })

  useEffect(() => {
    fetchRecipes()
      .then((data) => {
        setRecipes(data.slice(0, 6))
      })
      .catch((err) => {
        console.error("Failed to load recipes for homepage", err)
      })
  }, [])

  const handleCheckboxChange = (category, value) => {
    setFilters((prev) => {
      const isSelected = prev[category].includes(value)
      return {
        ...prev,
        [category]: isSelected ? prev[category].filter((item) => item !== value) : [...prev[category], value],
      }
    })
  }

  const resetFilters = () => {
    setFilters({
      diet: [],
      allergies: [],
      cuisine: [],
      types: [],
    })
  }


  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <div className="welcome-section">
              <h2 className="title">Welcome to Recipy!</h2>
              <h3 className="subheading">Find sustainable recipes to nourish yourself and the planet.</h3>
            </div>
          </div>

          <div className="salad-image">
            <img src="/salad.jpg" alt="Salad" className="salad-img" />
          </div>
        </div>
      </section>

      {/* Recipes Section with Filters */}
      <section className="recipes-section">
        <div className="container">
          <h2 className="section-title">Explore Our Recipes</h2>

          <div className="recipes-container">
            {/* Filter Sidebar */}
            <div className="filter-sidebar">
              <h4 className="filter-title">Filters</h4>

              <FilterCategory
                title="Diet"
                category="diet"
                options={["Dairy Free", "Egg Free", "Sugar Free", "Gluten Free"]}
                selected={filters.diet}
                onChange={(value) => handleCheckboxChange("diet", value)}
              />

              <FilterCategory
                title="Allergies"
                category="allergies"
                options={["Gluten", "Legumes", "Grain", "Fruits"]}
                selected={filters.allergies}
                onChange={(value) => handleCheckboxChange("allergies", value)}
              />

              <FilterCategory
                title="Cuisine"
                category="cuisine"
                options={["Asian", "Italian", "Chinese", "Thai"]}
                selected={filters.cuisine}
                onChange={(value) => handleCheckboxChange("cuisine", value)}
              />

              <FilterCategory
                title="Types"
                category="types"
                options={["Breakfast", "Main Dishes", "Appetizers"]}
                selected={filters.types}
                onChange={(value) => handleCheckboxChange("types", value)}
              />

              <button className="reset-btn" onClick={resetFilters}>
                Reset
              </button>
            </div>

            {/* Recipe Grid */}
            <div className="recipe-content">
              <div className="recipe-grid">
                {recipes.map((recipe) => (
                  <RecipeCard key={recipe.id} recipe={recipe} onDelete={() => {}} onDuplicate={() => {}} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function FilterCategory({ title, category, options, selected, onChange }) {
  return (
    <div className="filter-category">
      <h5 className={`filter-label ${category}`}>{title}</h5>
      {options.map((option) => (
        <label key={option} className="filter-option">
          <input type="checkbox" checked={selected.includes(option)} onChange={() => onChange(option)} />
          <span>{option}</span>
        </label>
      ))}
    </div>
  )
}


export default HomePage
