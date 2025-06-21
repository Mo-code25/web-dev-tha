import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../styles/EditRecipePage.css';
import { useAdminAuth } from '../context/AdminAuthContext';

function EditRecipePage() {
    const { id } = useParams();
    const {auth, loading} = useAdminAuth()
    const navigate = useNavigate();
    const [recipe, setRecipe] = useState({
        title: '',
        description: '',
        servings: '',
        prep_time: '',
        cook_time: '',
        ingredients: '',
        instructions: '',
        image: null,
    });
    const [message, setMessage] = useState(null);

    useEffect(() => {
        if (!loading) {
            if (!auth) {
                alert("You are not admin!");
                navigate("/");
            }
        }
    }, [auth, loading, navigate]);


    useEffect(() => {
        fetch(`http://localhost:9000/api/recipes/${id}`)
            .then((res) => res.json())
            .then((data) => {
                setRecipe({
                    ...data,
                    ingredients: Array.isArray(data.ingredients)
                        ? data.ingredients.map((i) =>
                              typeof i === 'object' && i.quantity
                                  ? `${i.quantity} ${i.name}`
                                  : i.name || i
                          ).join('\n')
                        : data.ingredients,
                    instructions: Array.isArray(data.instructions)
                        ? data.instructions.map((step) =>
                              typeof step === 'object' && step.text
                                  ? `${step.step}. ${step.text}`
                                  : step.text || step
                          ).join('\n')
                        : data.instructions,
                });
            })
            .catch((err) => {
                console.error('Error loading recipe:', err);
                setMessage('Error loading recipe.');
            });
    }, [id]);

    const handleChange = (e) => {
        const { name, value, type, files } = e.target;
        setRecipe((prev) => ({
            ...prev,
            [name]: type === 'file' ? files[0] : value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData();

        formData.append('title', recipe.title);
        formData.append('description', recipe.description);
        formData.append('servings', recipe.servings);
        formData.append('prep_time', recipe.prep_time);
        formData.append('cook_time', recipe.cook_time);

        // Convert plain text to JSON array format
        formData.append('ingredients', JSON.stringify(
            recipe.ingredients.split('\n').map(line => {
                const [quantity, ...nameParts] = line.trim().split(' ');
                return {
                    quantity,
                    name: nameParts.join(' ')
                };
            })
        ));

        formData.append('instructions', JSON.stringify(
            recipe.instructions.split('\n').map((line, idx) => ({
                step: idx + 1,
                text: line.replace(/^\d+\.\s*/, '').trim()
            }))
        ));

        if (recipe.image instanceof File) {
            formData.append('image', recipe.image);
        }

        try {
            const res = await fetch(`http://localhost:9000/api/protected/recipes/${id}`, {
                method: 'PUT',
                body: formData,
            });

            if (!res.ok) throw new Error('Update failed');
            setMessage('Recipe updated successfully!');
            navigate(`/recipes/${id}`);
        } catch (err) {
            console.error('Update error:', err);
            setMessage('Failed to update recipe.');
        }
    };

    return (
        <div className="edit-recipe-page">
            <h2 className="title">Edit Recipe</h2>
            {message && <div className="message error">{message}</div>}

            <form onSubmit={handleSubmit} className="form" encType="multipart/form-data">
                <div className="form-group">
                    <label className="label">Title</label>
                    <input
                        type="text"
                        name="title"
                        value={recipe.title}
                        onChange={handleChange}
                        className="input"
                        required
                    />
                </div>

                <div className="form-group">
                    <label className="label">Description</label>
                    <textarea
                        name="description"
                        value={recipe.description}
                        onChange={handleChange}
                        rows="3"
                        className="textarea"
                        required
                    />
                </div>

                <div className="form-row">
                    <div className="form-col">
                        <label className="label">Servings</label>
                        <input
                            type="text"
                            name="servings"
                            value={recipe.servings}
                            onChange={handleChange}
                            className="input"
                        />
                    </div>

                    <div className="form-col">
                        <label className="label">Prep Time</label>
                        <input
                            type="text"
                            name="prep_time"
                            value={recipe.prep_time}
                            onChange={handleChange}
                            className="input"
                            required
                        />
                    </div>

                    <div className="form-col">
                        <label className="label">Cook Time</label>
                        <input
                            type="text"
                            name="cook_time"
                            value={recipe.cook_time}
                            onChange={handleChange}
                            className="input"
                            required
                        />
                    </div>
                </div>

                <div className="form-group">
                    <label className="label">Ingredients</label>
                    <textarea
                        name="ingredients"
                        value={recipe.ingredients}
                        onChange={handleChange}
                        rows="5"
                        className="textarea"
                        placeholder="Enter ingredients, one per line (e.g., '2 cups flour')"
                        required
                    />
                </div>

                <div className="form-group">
                    <label className="label">Instructions</label>
                    <textarea
                        name="instructions"
                        value={recipe.instructions}
                        onChange={handleChange}
                        rows="6"
                        className="textarea"
                        placeholder="Enter instructions, one per line (e.g., '1. Mix ingredients')"
                        required
                    />
                </div>

                <div className="form-group">
                    <label className="label">Current Image</label>
                    {recipe.image && typeof recipe.image === 'string' && (
                        <img
                            src={`http://localhost:9000${recipe.image}`}
                            alt="Current Recipe"
                            className="image"
                        />
                    )}
                    <label className="label">Upload New Image</label>
                    <input
                        type="file"
                        name="image"
                        onChange={handleChange}
                        className="file-input"
                    />
                </div>

                <button type="submit" className="submit-button">
                    Update Recipe
                </button>
            </form>
        </div>
    );
}

export default EditRecipePage;