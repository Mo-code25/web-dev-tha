import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchRecipe } from '../api/recipes';
import { useAdminAuth } from '../context/AdminAuthContext';
import '../styles/RecipeDetailPage.css';

function RecipeDetailPage() {
    const { id } = useParams();
    const [recipe, setRecipe] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    const { auth } = useAdminAuth();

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

    if (loading) return <p className="loading-text">Loading...</p>;
    if (error) return <p className="error-text">{error}</p>;

    return (
        <div className="recipe-detail-page">
            <div className="recipe-detail-container">
                <h2>{recipe.title}</h2>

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
                    onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = '/placeholder.png';
                    }}
                />

                {/* Recipe details */}
                <div className="recipe-content">
                    <p className="description-text">{recipe.description}</p>

                    <div className="recipe-info">
                        <div className="info-item">
                            <div className="info-label">Prep Time</div>
                            <div className="info-value">{recipe.prep_time} minutes</div>
                        </div>
                        <div className="info-item">
                            <div className="info-label">Cook Time</div>
                            <div className="info-value">{recipe.cook_time} minutes</div>
                        </div>
                        <div className="info-item">
                            <div className="info-label">Servings</div>
                            <div className="info-value">{recipe.servings || 'Not specified'}</div>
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

                {/* Edit link - only show if user is authenticated */}
                {auth && (
                    <div className="edit-button-container">
                        <Link to={`/edit/${recipe.id}`} className="edit-link">
                            Edit Recipe
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}

export default RecipeDetailPage;

