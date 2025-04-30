import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function EditRecipePage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [recipe, setRecipe] = useState({
        title: '',
        description: '',
        ingredients: '',
        instructions: '',
        image: null, // Now null to handle file input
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
        if (type === 'file') {
            setRecipe((prev) => ({
                ...prev,
                [name]: files[0], // Handle image file upload
            }));
        } else {
            setRecipe((prev) => ({
                ...prev,
                [name]: value,
            }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append('title', recipe.title);
        formData.append('description', recipe.description);
        formData.append('ingredients', recipe.ingredients);
        formData.append('instructions', recipe.instructions);

        if (recipe.image) {
            formData.append('image', recipe.image); // Append the image file if it exists
        }

        try {
            const res = await fetch(`http://localhost:9000/api/recipes/${id}`, {
                method: 'PUT',
                body: formData, // Use FormData for file upload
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
        <div className="max-w-2xl mx-auto p-4">
            <h2 className="text-2xl font-bold mb-4">Edit Recipe</h2>
            {message && <p className="mb-4 text-red-500">{message}</p>}
            <form onSubmit={handleSubmit} className="space-y-4" encType="multipart/form-data">
                <div>
                    <label className="block font-medium">Title</label>
                    <input
                        type="text"
                        name="title"
                        value={recipe.title}
                        onChange={handleChange}
                        className="w-full border rounded px-3 py-2"
                        required
                    />
                </div>
                <div>
                    <label className="block font-medium">Description</label>
                    <textarea
                        name="description"
                        value={recipe.description}
                        onChange={handleChange}
                        className="w-full border rounded px-3 py-2"
                        required
                    />
                </div>
                <div>
                    <label className="block font-medium">Ingredients</label>
                    <textarea
                        name="ingredients"
                        value={recipe.ingredients}
                        onChange={handleChange}
                        className="w-full border rounded px-3 py-2"
                        required
                    />
                </div>
                <div>
                    <label className="block font-medium">Instructions</label>
                    <textarea
                        name="instructions"
                        value={recipe.instructions}
                        onChange={handleChange}
                        className="w-full border rounded px-3 py-2"
                        required
                    />
                </div>
                <div>
                    <label className="block font-medium">Upload New Image</label>
                    <input
                        type="file"
                        name="image"
                        onChange={handleChange}
                        className="w-full border rounded px-3 py-2"
                    />
                </div>
                <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
                >
                    Update Recipe
                </button>
            </form>
        </div>
    );
}

export default EditRecipePage;