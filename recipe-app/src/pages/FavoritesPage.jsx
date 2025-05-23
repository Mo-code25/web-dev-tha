"use client"
import "../styles/App.css"
import "../styles/FavoritesPage.css"

function FavoritesPage() {
  return (
    <div className="favorites-page">
      <section className="favorites-section">
        <div className="container">
          <h2 className="section-title">Your Favorite Recipes</h2>

          <div className="favorites-content">
            <p className="favorites-text">
              Your favorite recipes will be stored here for quick and easy access whenever you need them.
            </p>
            <p className="favorites-text">Start exploring recipes and build your personal collection of favorites!</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default FavoritesPage
