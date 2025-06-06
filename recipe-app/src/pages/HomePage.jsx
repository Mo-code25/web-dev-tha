"use client"

import { useState, useEffect } from "react"
import { fetchRecipes } from "../api/recipes"
import RecipeCard from "../components/RecipeCard"
import "../styles/App.css"

function HomePage() {
  const [recipes, setRecipes] = useState([])

  useEffect(() => {
    fetchRecipes()
      .then((data) => {
        setRecipes(data.slice(0, 8)) // Show just a few featured recipes
      })
      .catch((err) => {
        console.error("Failed to load recipes for homepage", err)
      })
  }, [])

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

      {/* Featured Recipes Section */}
      <section className="recipes-section">
        <div className="container">
          <h2 className="section-title">Featured Recipes</h2>
          <div className="recipe-grid">
            {recipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onDelete={() => {}}
                onDuplicate={() => {}}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage