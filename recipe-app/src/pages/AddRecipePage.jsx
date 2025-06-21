import React, { useEffect, useState } from 'react';
import '../styles/RecipeDetailPage.css'; // Reuse the same CSS for consistency
import { useAdminAuth } from '../context/AdminAuthContext';
import { useNavigate } from 'react-router-dom';

const AddRecipePage = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [image, setImage] = useState(null);
    const [ingredients, setIngredients] = useState('');
    const [instructions, setInstructions] = useState('');
    const [message, setMessage] = useState(null);
    const {auth} = useAdminAuth()
    const navigate = useNavigate()

    useEffect(() => {
        if(!auth) {
            alert("You are not admin!")
            navigate("/")
        }
    }, [])

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append('title', title);
        formData.append('description', description);
        formData.append('ingredients', ingredients);
        formData.append('instructions', instructions);
        formData.append('image', image);

        try {
            const res = await fetch('http://localhost:9000/api/protected/recipes', {
                method: 'POST',
                body: formData,
            });

            if (!res.ok) throw new Error('Failed to add recipe');

            const data = await res.json();
            setMessage(`Recipe added: ${data.title}`);
            setTitle('');
            setDescription('');
            setIngredients('');
            setInstructions('');
            setImage(null);
        } catch (err) {
            console.error('Error:', err);
            setMessage('Error adding recipe');
        }
    };

    return (
        <div className="recipe-detail-page">
            <div className="recipe-detail-container">
                <h2>Add a New Recipe</h2>
                {message && <p className="success-text">{message}</p>}

                <form onSubmit={handleSubmit} className="recipe-form">
                    <label className="form-label">Title</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                        className="form-input"
                    />

                    <label className="form-label">Description</label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        required
                        className="form-input"
                    />

                    <label className="form-label">Ingredients (one per line)</label>
                    <textarea
                        value={ingredients}
                        onChange={(e) => setIngredients(e.target.value)}
                        required
                        className="form-input"
                    />

                    <label className="form-label">Instructions (one step per line)</label>
                    <textarea
                        value={instructions}
                        onChange={(e) => setInstructions(e.target.value)}
                        required
                        className="form-input"
                    />

                    <label className="form-label">Image</label>
                    <input
                        type="file"
                        onChange={(e) => setImage(e.target.files[0])}
                        accept="image/*"
                        required
                        className="form-input"
                    />

                    <button type="submit" className="edit-link">
                        Submit Recipe
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddRecipePage;