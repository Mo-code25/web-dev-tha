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
        <section className='hero'>
        <div className="hero-container">
            <div className="welcome-section">
                <h2 className="title">Welcome to GreenFork! </h2>
                <h3 className="subheading">Find sustainable recipes to nourish yourself and the planet.</h3>  
                <button className="explore-btn">Explore Recipes</button>
               
            </div>
            <div className="salad-image">
                <img src="/salad.jpg" alt="Salad" className='salad-img' />
                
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
        </section>
    );
}

export default HomePage;