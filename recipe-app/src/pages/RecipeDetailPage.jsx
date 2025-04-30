import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom'; // Import Link here as well
import { fetchRecipe } from '../api/recipes'; // Assuming you have this fetchRecipe function

function RecipeDetailPage() {
    const { id } = useParams(); // Get the ID from the URL (e.g., /recipes/1)
    const [recipe, setRecipe] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchRecipe(id)
            .then((data) => {
                setRecipe(data); // Set the recipe in the state
                setLoading(false); // Loading is complete
            })
            .catch((err) => {
                setError('Failed to load recipe');
                setLoading(false); // Catch error
                console.error(err);
            });
    }, [id]); // Re-run this effect whenever the id changes

    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;

    return (
        <div style={{ padding: '2rem' }}>
            <h2>{recipe.title}</h2>
            <p>{recipe.description}</p>
            <img
                src={recipe.image ? `http://localhost:9000${recipe.image}` : 'https://via.placeholder.com/250'}
                alt={recipe.title}
                style={{ width: '20rem', height: '20rem', objectFit: 'cover', borderRadius: '6px' }}
            />
            <p>Full recipe steps would be here...</p>

            {/* Edit Link */}
            <Link
                to={`/edit/${recipe.id}`}
                style={{
                    display: 'inline-block',
                    marginTop: '1rem',
                    padding: '0.5rem 1rem',
                    backgroundColor: '#007bff',
                    color: '#fff',
                    borderRadius: '4px',
                    textDecoration: 'none'
                }}
            >
                Edit Recipe
            </Link>
        </div>
    );
}

export default RecipeDetailPage;