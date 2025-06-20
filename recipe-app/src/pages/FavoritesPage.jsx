"use client"

import { useState, useEffect } from "react"
import { getFavorites, removeFromFavorites } from "../utils/favorites"
import { fetchRecipes } from "../api/recipes"
import RecipeCard from "../components/RecipeCard"
import "../styles/App.css"
import "../styles/FavoritesPage.css"

function FavoritesPage() {
  // store favorite recipes
  const [favoriteRecipes, setFavoriteRecipes] = useState([])
  const [loading, setLoading] = useState(true)

  // Load favorites when page loads
  const loadFavorites = async () => {
    try {
      // Get favorite IDs from localStorage
      const favoriteIds = getFavorites()

      // If no favorites, stop loading
      if (favoriteIds.length === 0) {
        setFavoriteRecipes([])
        setLoading(false)
        return
      }

      // Get all recipes from API
      const allRecipes = await fetchRecipes()

      // Filter to only show favorited recipes
      const favorites = allRecipes.filter((recipe) => favoriteIds.includes(recipe.id))

      setFavoriteRecipes(favorites)
    } catch (error) {
      console.error("Error loading favorites:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadFavorites()
  }, [])

  // Handle removing a recipe from favorites
  const handleRemoveFromFavorites = (recipeId) => {
    removeFromFavorites(recipeId)
    // Update the UI immediately by filtering out the removed recipe
    setFavoriteRecipes((prevRecipes) => prevRecipes.filter((recipe) => recipe.id !== recipeId))
  }

  if (loading) {
    return (
      <div className="favorites-page">
        <section className="favorites-section">
          <div className="container">
            <h2 className="section-title">Your Favorite Recipes</h2>
            <p className="loading-text">Loading your favorites...</p>
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="favorites-page">
      <section className="favorites-section">
        <div className="container">
          <h2 className="section-title">Your Favorite Recipes</h2>

          {/* Show favorites or empty message */}
          {favoriteRecipes.length > 0 ? (
            // Show favorites
            <div className="recipe-grid">
              {favoriteRecipes.map((recipe) => (
                <RecipeCard
                  key={recipe.id}
                  recipe={recipe}
                  onDelete={() => {}}
                  onDuplicate={() => {}}
                  onFavoriteToggle={handleRemoveFromFavorites}
                  isFavoritesPage={true}
                />
              ))}
            </div>
          ) : (
            //  empty message
            <div className="favorites-content">
              <p className="favorites-text">You haven't added any favorite recipes yet.</p>
              <p className="favorites-text">
                Start exploring recipes and click the ❤️ heart icon to add them to your favorites!
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default FavoritesPage
