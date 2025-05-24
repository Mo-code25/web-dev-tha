import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchRecipe } from '../api/recipes';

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

    if (loading) return <p>Loading...</p>;
    if (error) return <p style={{ color: 'red' }}>{error}</p>;

    return (
        <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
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
    style={{
        width: '300px',
        height: '300px',
        objectFit: 'cover',
        borderRadius: '8px',
        marginBottom: '1rem'
    }}
    onError={(e) => {
        e.target.onerror = null;
        e.target.src = '/placeholder.png';
    }}
/>

            {/* Recipe details */}
            <div style={{ lineHeight: '1.6', maxWidth: '600px' }}>
                <p><strong>Description:</strong> {recipe.description}</p>

                <p><strong>Preparation Time:</strong> {recipe.prep_time} minutes</p>
                <p><strong>Cooking Time:</strong> {recipe.cook_time} minutes</p>
                
                <p><strong>Ingredients:</strong></p>
                <pre style={{ background: '#f1f1f1', padding: '1rem', borderRadius: '6px' }}>
                    {Array.isArray(recipe.ingredients) && recipe.ingredients.length > 0
                        ? recipe.ingredients.map((ing, idx) => `${ing.quantity} ${ing.name}\n`)
                        : 'No ingredients found.'}
                </pre>

                <p><strong>Instructions:</strong></p>
                <pre style={{ background: '#f9f9f9', padding: '1rem', borderRadius: '6px' }}>
                    {Array.isArray(recipe.instructions) && recipe.instructions.length > 0
                        ? recipe.instructions.map((step, idx) => `${step.step}. ${step.text}\n`)
                        : 'No instructions found.'}
                </pre>
            </div>

            {/* Edit link */}
            <Link
                to={`/edit/${recipe.id}`}
                style={{
                    display: 'inline-block',
                    marginTop: '1.5rem',
                    padding: '0.5rem 1rem',
                    backgroundColor: '#007bff',
                    color: '#fff',
                    borderRadius: '4px',
                    textDecoration: 'none',
                }}
            >
                Edit Recipe
            </Link>
        </div>
    );
}

export default RecipeDetailPage;