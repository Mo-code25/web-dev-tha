import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchRecipes, deleteRecipe, duplicateRecipe } from '../api/recipes';

function RecipeListPage() {
    const [recipes, setRecipes] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');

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

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this recipe?')) {
            try {
                await deleteRecipe(id);
                setRecipes((prev) => prev.filter((recipe) => recipe.id !== id));
                setMessage('Recipe deleted successfully.');
            } catch (err) {
                console.error('Error deleting recipe:', err);
                setError('Failed to delete recipe');
            }
        }
    };

    const handleDuplicate = async (id) => {
        try {
            const newRecipe = await duplicateRecipe(id);
            setRecipes((prev) => [newRecipe, ...prev]);
            setMessage('Recipe duplicated successfully.');
        } catch (err) {
            console.error('Error duplicating recipe:', err);
            setError('Failed to duplicate recipe');
        }
    };

    if (loading) return <p>Loading recipes...</p>;
    if (error) return <p style={{ color: 'red' }}>{error}</p>;

    return (
        <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
            {message && (
                <div style={{ margin: '1rem 0', color: 'green', fontWeight: 'bold' }}>
                    {message}
                </div>
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2>Recipe List</h2>
                <Link
                    to="/add"
                    style={{
                        backgroundColor: '#28a745',
                        color: '#fff',
                        padding: '0.5rem 1rem',
                        borderRadius: '5px',
                        textDecoration: 'none',
                    }}
                >
                    + Add New Recipe
                </Link>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.5rem', marginTop: '1.5rem' }}>
                {recipes.map((recipe) => (
                    <div
                        key={recipe.id}
                        style={{
                            border: '1px solid #ddd',
                            borderRadius: '8px',
                            padding: '1rem',
                            backgroundColor: '#f9f9f9',
                            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                        }}
                    >
                        <img
                            src={recipe.image ? `http://localhost:9000${recipe.image}` : 'https://via.placeholder.com/250'}
                            alt={recipe.title}
                            style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '6px' }}
                        />
                        <h3 style={{ marginTop: '0.5rem' }}>{recipe.title}</h3>
                        <p style={{ fontSize: '0.9rem', color: '#555' }}>{recipe.description}</p>
                        <div style={{ marginTop: '1rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                            {/* Link uses numeric ID now */}
                            <Link
                                to={`/recipes/${recipe.id}`}
                                style={{
                                    backgroundColor: '#17a2b8',
                                    color: '#fff',
                                    padding: '0.4rem 0.8rem',
                                    borderRadius: '4px',
                                    textDecoration: 'none',
                                }}
                            >
                                View
                            </Link>
                            <Link
                                to={`/edit/${recipe.id}`}
                                style={{
                                    backgroundColor: '#007bff',
                                    color: '#fff',
                                    padding: '0.4rem 0.8rem',
                                    borderRadius: '4px',
                                    textDecoration: 'none',
                                }}
                            >
                                Edit
                            </Link>
                            <button
                                onClick={() => handleDelete(recipe.id)}
                                style={{
                                    backgroundColor: '#dc3545',
                                    color: '#fff',
                                    border: 'none',
                                    padding: '0.4rem 0.8rem',
                                    borderRadius: '4px',
                                    cursor: 'pointer',
                                }}
                            >
                                Delete
                            </button>
                            <button
                                onClick={() => handleDuplicate(recipe.id)}
                                style={{
                                    backgroundColor: '#ffc107',
                                    color: '#000',
                                    border: 'none',
                                    padding: '0.4rem 0.8rem',
                                    borderRadius: '4px',
                                    cursor: 'pointer',
                                }}
                            >
                                Duplicate
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default RecipeListPage;