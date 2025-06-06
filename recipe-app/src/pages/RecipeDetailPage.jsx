import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchRecipe } from '../api/recipes';
import "../styles/RecipeDetailPage.css"

function RecipeDetailPage() {
    const { id } = useParams();
    const [recipe, setRecipe] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchRecipe(id)
            .then((data) => {
                setRecipe(data);
                setLoading(false);
            })
            .catch((err) => {
                setError('Failed to load recipe');
                setLoading(false);
                console.error(err);
            });
    }, [id]);

    if (loading) return <div className="recipe-detail-page"><p className="loading-text">Loading...</p></div>;
    if (error) return <div className="recipe-detail-page"><p className="error-text">{error}</p></div>;
    return (
       <div className="recipe-detail-page">
            <div className="recipe-detail-container">
                <h2 className="recipe-title">{recipe.title}</h2>
            {/* Image preview */}
           <img
                    src={
                        recipe.image
                            ? recipe.image.startsWith('http')
                                ? recipe.image
                                : `http://localhost:9000${recipe.image.startsWith('/') ? recipe.image : '/' + recipe.image}`
                            : '/placeholder.png'
                    }
                    alt={recipe.title}
                    className="recipe-image"
                    onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = '/placeholder.png';
                    }}
                />


            {/* Recipe details */}
 <div className="recipe-content">
                    <div className="recipe-section">
                        <p className="description-text"><strong>Description:</strong> {recipe.description}</p>
                    </div>

                    <div className="recipe-info">
                        <div className="info-item">
<div className="info-label">Servings</div>
              <div className="info-value">{recipe.servings || "Not specified"}</div>
            </div>
            <div className="info-item">

                            
                            <div className="info-label">Preparation Time</div>
                            <div className="info-value">{recipe.prep_time} minutes</div>
                        </div>
                        <div className="info-item">
                            <div className="info-label">Cooking Time</div>
                            <div className="info-value">{recipe.cook_time} minutes</div>
                        </div>
                    </div>

                    <div className="recipe-section">
                        <h3 className="section-title">Ingredients</h3>
                        <div className="ingredients-list">
                            {Array.isArray(recipe.ingredients) && recipe.ingredients.length > 0
                                ? recipe.ingredients.map((ing, idx) => `${ing.quantity} ${ing.name}\n`)
                                : 'No ingredients found.'}
                        </div>
                    </div>

                    <div className="recipe-section">
                        <h3 className="section-title">Instructions</h3>
                        <div className="instructions-list">
                            {Array.isArray(recipe.instructions) && recipe.instructions.length > 0
                                ? recipe.instructions.map((step, idx) => `${step.step}. ${step.text}\n`)
                                : 'No instructions found.'}
                        </div>
                    </div>
                </div>


        <div className="edit-button-container">
          <Link to={`/edit/${recipe.id}`} className="edit-link">
            Edit Recipe
          </Link>
        </div>
            </div>
        </div>
    );
}


export default RecipeDetailPage;