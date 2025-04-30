import React, { useState } from 'react';

const AddRecipePage = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [image, setImage] = useState(null); // Image will now be a File object
    const [ingredients, setIngredients] = useState('');
    const [instructions, setInstructions] = useState('');
    const [message, setMessage] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append('title', title);
        formData.append('description', description);
        formData.append('ingredients', ingredients);
        formData.append('instructions', instructions);
        formData.append('image', image); // Add the image file to the form data

        try {
            const res = await fetch('http://localhost:9000/api/recipes', {
                method: 'POST',
                body: formData, // Use FormData as body
            });

            if (!res.ok) throw new Error('Failed to add recipe');

            const data = await res.json();
            setMessage(`Recipe added: ${data.title}`);
            setTitle('');
            setDescription('');
            setIngredients('');
            setInstructions('');
            setImage(null); // Reset the image field after submit
        } catch (err) {
            console.error('Error:', err);
            setMessage('Error adding recipe');
        }
    };

    return (
        <div className="p-6">
            <h1 className="text-2xl font-semibold mb-4">Add Recipe</h1>
            {message && <p className="text-lg text-green-500 mb-4">{message}</p>}
            <form onSubmit={handleSubmit}>
                <label className="block mb-2">Title:</label>
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    className="border p-2 w-full mb-4"
                />

                <label className="block mb-2">Description:</label>
                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                    className="border p-2 w-full mb-4"
                />

                <label className="block mb-2">Ingredients:</label>
                <textarea
                    value={ingredients}
                    onChange={(e) => setIngredients(e.target.value)}
                    required
                    className="border p-2 w-full mb-4"
                />

                <label className="block mb-2">Instructions:</label>
                <textarea
                    value={instructions}
                    onChange={(e) => setInstructions(e.target.value)}
                    required
                    className="border p-2 w-full mb-4"
                />

                <label className="block mb-2">Image:</label>
                <input
                    type="file"
                    onChange={(e) => setImage(e.target.files[0])}
                    accept="image/*"
                    required
                    className="border p-2 w-full mb-4"
                />

                <button
                    type="submit"
                    className="bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition duration-300"
                >
                    Add Recipe
                </button>
            </form>
        </div>
    );
};

export default AddRecipePage;