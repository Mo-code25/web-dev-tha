// store the helper function favourite using browser storage

/**
 * Get all  recipe IDs(favourite ones)
 * @returns {Array} Array of recipe IDs that are favorites
 */
export const getFavorites = () => {
  try {
    const favorites = localStorage.getItem("favoriteRecipes")
    return favorites ? JSON.parse(favorites) : []
  } catch (error) {
    console.error("Error getting favorites:", error)
    return []
  }
}

/**
 * Add a recipe to favorites
 * @param {number} recipeId - The ID of the recipe to add
 * @returns {boolean} True if added successfully
 */
export const addToFavorites = (recipeId) => {
  try {
    const favorites = getFavorites()
    if (!favorites.includes(recipeId)) {
      const updatedFavorites = [...favorites, recipeId]
      localStorage.setItem("favoriteRecipes", JSON.stringify(updatedFavorites))
      return true
    }
    return false
  } catch (error) {
    console.error("Error adding to favorites:", error)
    return false
  }
}

/**
 * Remove a recipe from favorites
 * @param {number} recipeId - The ID of the recipe to remove
 * @returns {boolean} True if removed successfully
 */
export const removeFromFavorites = (recipeId) => {
  try {
    const favorites = getFavorites()
    const updatedFavorites = favorites.filter((id) => id !== recipeId)
    localStorage.setItem("favoriteRecipes", JSON.stringify(updatedFavorites))
    return true
  } catch (error) {
    console.error("Error removing from favorites:", error)
    return false
  }
}

/**
 * Check if a recipe is in favorites
 * @param {number} recipeId - The ID of the recipe to check
 * @returns {boolean} True if recipe is favorited
 */
export const isFavorite = (recipeId) => {
  try {
    const favorites = getFavorites()
    return favorites.includes(recipeId)
  } catch (error) {
    console.error("Error checking if favorite:", error)
    return false
  }
}
