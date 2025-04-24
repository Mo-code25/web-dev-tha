import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { fetchRecipe } from '../api/recipes'; // Wir holen uns die Funktion aus der api/recipes.js

function RecipeDetailPage() {
    const { id } = useParams(); // Hole die ID aus der URL (z.B. /recipes/1)
    const [recipe, setRecipe] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchRecipe(id)
            .then((data) => {
                setRecipe(data); // Setze das Rezept in den State
                setLoading(false); // Laden abgeschlossen
            })
            .catch((err) => {
                setError('Failed to load recipe');
                setLoading(false); // Fehler abgefangen
                console.error(err);
            });
    }, [id]); // Wir hören auf die ID, damit wir es neu laden, wenn sich die ID ändert

    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;

    return (
        <div>
            <h2>{recipe.title}</h2>
            <p>{recipe.description}</p>
            <img src={recipe.image} alt={recipe.title} style={{ maxWidth: '400px' }} />
            <p>Full recipe steps would be here...</p>
        </div>
    );
}

export default RecipeDetailPage;
