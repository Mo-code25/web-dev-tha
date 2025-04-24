import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'; // Link für die Navigation
import { fetchRecipes } from '../api/recipes';

function RecipeListPage() {
    const [recipes, setRecipes] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchRecipes()
            .then((data) => {
                setRecipes(data);
                setLoading(false);
            })
            .catch((err) => {
                setError('Failed to load recipes');
                setLoading(false);
                console.error(err);
            });
    }, []);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;

    return (
        <div>
            <h2>Recipe List</h2>
            <Link to="/add">Add New Recipe</Link>
            <ul>
                {recipes.map(recipe => (
                    <li key={recipe.id}>
                        <h3>{recipe.title}</h3>
                        <p>{recipe.description}</p>
                        <img src={recipe.image} alt={recipe.title} style={{ maxWidth: '200px' }} />
                        <Link to={`/recipes/${recipe.id}`}>View Details</Link> {/* Link zur Detailseite */}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default RecipeListPage;
