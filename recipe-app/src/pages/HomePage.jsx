import React, { useState, useEffect } from 'react';
import { fetchRecipes } from '../api/recipes';
import RecipeCard from '../components/RecipeCard'; 
import '../styles/App.css'; // Import custom styles for the homepage

function HomePage() {
    const [recipes, setRecipes] = useState([]);

    useEffect(() => {
        fetchRecipes()
            .then((data) => {
                setRecipes(data.slice(0, 6));  // Get only the first 6 recipes
            })
            .catch((err) => {
                console.error('Failed to load recipes for homepage', err);
            });
    }, []);

    return (
        <div className="home-page">
            <div className="welcome-section">
                <h2 className="title">Welcome to the Recipe App</h2>
                <h3 className="subheading">Discover Delicious Recipes!</h3>
            </div>
            <div className="recipe-grid">
                {recipes.map((recipe) => (
                    <RecipeCard 
                        key={recipe.id} 
                        recipe={recipe} 
                        onDelete={() => {}} // You can implement delete functionality here if needed
                        onDuplicate={() => {}} // Implement duplicate functionality here if needed
                    />
                ))}
            </div>
        </div>
    );
}

export default HomePage;