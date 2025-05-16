import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../styles/EditRecipePage.css';  // Import custom styles

function EditRecipePage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [recipe, setRecipe] = useState({
        title: '',
        description: '',
        servings: '',
        prep_time: '',
        cook_time: '',
        image: null,
    });
    const [message, setMessage] = useState(null);

    useEffect(() => {
        fetch(`http://localhost:9000/api/recipes/${id}`)
            .then((res) => res.json())
            .then((data) => {
                setRecipe(data);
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
        formData.append('ingredients', recipe.ingredients);
        formData.append('instructions', recipe.instructions);
        if (recipe.image instanceof File) {
            formData.append('image', recipe.image);
        }

        try {
            const res = await fetch(`http://localhost:9000/api/recipes/${id}`, {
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

                <div className="form-group">
                    <label className="label">Servings</label>
                    <textarea
                        name="servings"
                        value={recipe.servings}
                        onChange={handleChange}
                        rows="4"
                        className="textarea"
                        required
                    />
                </div>

                <div className="form-group">
                    <label className="label">Prep_time</label>
                    <textarea
                        name="prep_time"
                        value={recipe.prep_time}
                        onChange={handleChange}
                        rows="5"
                        className="textarea"
                        required
                    />
                </div>

                <div className="form-group">
                    <label className="label">Cook_time</label>
                    <textarea
                        name="prep_time"
                        value={recipe.cook_time}
                        onChange={handleChange}
                        rows="5"
                        className="textarea"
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

                <button
                    type="submit"
                    className="submit-button"
                >
                    Update Recipe
                </button>
            </form>
        </div>
    );
}

export default EditRecipePage;