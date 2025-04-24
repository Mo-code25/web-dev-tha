import React, { useState } from 'react';

const AddRecipePage = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [image, setImage] = useState('');
    const [message, setMessage] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const newRecipe = { title, description, image };

        try {
            const res = await fetch('http://localhost:5000/api/recipes', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newRecipe),
            });

            if (!res.ok) throw new Error('Failed to add recipe');

            const data = await res.json();
            setMessage(`Recipe added: ${data.title}`);
            setTitle('');
            setDescription('');
            setImage('');
        } catch (err) {
            console.error('Error:', err);
            setMessage('Error adding recipe');
        }
    };

    return (
        <div>
            <h1>Add Recipe</h1>
            {message && <p>{message}</p>}
            <form onSubmit={handleSubmit}>
                <label>Title:<br />
                    <input value={title} onChange={(e) => setTitle(e.target.value)} required />
                </label>
                <br /><br />
                <label>Description:<br />
                    <textarea value={description} onChange={(e) => setDescription(e.target.value)} required />
                </label>
                <br /><br />
                <label>Image URL:<br />
                    <input value={image} onChange={(e) => setImage(e.target.value)} />
                </label>
                <br /><br />
                <button type="submit">Add Recipe</button>
            </form>
        </div>
    );
};

export default AddRecipePage;
