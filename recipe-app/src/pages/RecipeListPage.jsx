import React, { useState, useEffect } from 'react';
import { fetchRecipes, deleteRecipe, duplicateRecipe } from '../api/recipes';
import RecipeCard from '../components/RecipeCard';
import '../styles/App.css';

function RecipeListPage() {
    const [recipes, setRecipes] = useState([]);
    const [filters, setFilters] = useState({
        diet: [],
        allergies: [],
        cuisine: [],
        types: [],
    });
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchRecipes()
            .then((data) => {
                const normalized = data.map((recipe) => ({
                    ...recipe,
                    diet: Array.isArray(recipe.diet)
                        ? recipe.diet
                        : recipe.diet
                            ? recipe.diet.split(',').map(s => s.trim())
                            : [],
                    allergies: Array.isArray(recipe.allergies)
                        ? recipe.allergies
                        : recipe.allergies
                            ? recipe.allergies.split(',').map(s => s.trim())
                            : [],
                }));

                console.log("Normalized recipes:", normalized)

                setRecipes(normalized);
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

    const handleCheckboxChange = (category, value) => {
        setFilters((prev) => {
            const isSelected = prev[category].includes(value);
            return {
                ...prev,
                [category]: isSelected
                    ? prev[category].filter((item) => item !== value)
                    : [...prev[category], value],
            };
        });
    };

    const resetFilters = () => {
        setFilters({
            diet: [],
            allergies: [],
            cuisine: [],
            types: [],
        });
    };

    const filteredRecipes = recipes.filter((recipe) => {
        return (
            (filters.diet.length === 0 || filters.diet.every((d) => recipe.diet?.includes(d))) &&
            (filters.allergies.length === 0 || filters.allergies.every((a) => recipe.allergies?.includes(a))) &&
            (filters.cuisine.length === 0 || filters.cuisine.includes(recipe.cuisine)) &&
            (filters.types.length === 0 || filters.types.includes(recipe.type))
        );
    });

    if (loading) return <p>Loading recipes...</p>;
    if (error) return <p style={{ color: 'red' }}>{error}</p>;

    return (
        <div className="recipe-list-page">
            {message && <div className="message success">{message}</div>}

            <div className="container">
                <h2 className="section-title">All Recipes</h2>

                <div className="recipes-container">
                    {/* Filter Sidebar */}
                    <div className="filter-sidebar">
                        <h4 className="filter-title">Filters</h4>

                        <FilterCategory
                            title="Diet"
                            category="diet"
                            options={["Dairy Free", "Egg Free", "Sugar Free", "Gluten Free"]}
                            selected={filters.diet}
                            onChange={(value) => handleCheckboxChange("diet", value)}
                        />

                        <FilterCategory
                            title="Allergies"
                            category="allergies"
                            options={["Gluten", "Legumes", "Grain", "Fruits"]}
                            selected={filters.allergies}
                            onChange={(value) => handleCheckboxChange("allergies", value)}
                        />

                        <FilterCategory
                            title="Cuisine"
                            category="cuisine"
                            options={["Asian", "Italian", "Chinese", "Thai"]}
                            selected={filters.cuisine}
                            onChange={(value) => handleCheckboxChange("cuisine", value)}
                        />

                        <FilterCategory
                            title="Types"
                            category="types"
                            options={["Breakfast", "Main Dishes", "Appetizers"]}
                            selected={filters.types}
                            onChange={(value) => handleCheckboxChange("types", value)}
                        />

                        <button className="reset-btn" onClick={resetFilters}>
                            Reset Filters
                        </button>
                    </div>

                    {/* Recipe Grid */}
                    <div className="recipe-content">
                        <div className="recipe-grid">
                            {filteredRecipes.map((recipe) => (
                                <RecipeCard
                                    key={recipe.id}
                                    recipe={recipe}
                                    onDelete={() => handleDelete(recipe.id)}
                                    onDuplicate={() => handleDuplicate(recipe.id)}
                                />
                            ))}
                            {filteredRecipes.length === 0 && (
                                <p>No recipes match your selected filters.</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function FilterCategory({ title, category, options, selected, onChange }) {
    return (
        <div className="filter-category">
            <h5 className="filter-label">{title}</h5>
            {options.map((option) => (
                <label key={option} className="filter-option">
                    <input
                        type="checkbox"
                        checked={selected.includes(option)}
                        onChange={() => onChange(option)}
                    />
                    <span>{option}</span>
                </label>
            ))}
        </div>
    );
}

export default RecipeListPage;