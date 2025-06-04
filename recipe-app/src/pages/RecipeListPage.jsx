import React, { useState, useEffect } from 'react';
import { fetchRecipes, deleteRecipe, duplicateRecipe } from '../api/recipes';
import RecipeCard from '../components/RecipeCard';  // Make sure the import path is correct
import { useAdminAuth } from '../context/AdminAuthContext';


function RecipeListPage() {
    const [recipes, setRecipes] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');
    const { auth } = useAdminAuth();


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
        if (!auth) {
            alert('Nicht eingeloggt');
            return;
        }
        if (window.confirm('Are you sure you want to delete this recipe?')) {
            try {
                await deleteRecipe(id, auth.token);
                setRecipes((prev) => prev.filter((recipe) => recipe.id !== id));
                setMessage('Recipe deleted successfully.');
            } catch (err) {
                console.error('Error deleting recipe:', err);
                setError('Failed to delete recipe');
            }
        }
    };

    const handleDuplicate = async (id) => {
        if (!auth) {
            alert('Nicht eingeloggt');
            return;
        }
        try {
            const newRecipe = await duplicateRecipe(id, auth.token);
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
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.5rem', marginTop: '1.5rem' }}>
                {recipes.map((recipe) => (
                    <RecipeCard 
                        key={recipe.id} 
                        recipe={recipe} 
                        onDelete={handleDelete} 
                        onDuplicate={handleDuplicate} 
                    />
                ))}
            </div>
        </div>
    );
}

export default RecipeListPage;