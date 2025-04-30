// Recipe fetch
export async function fetchRecipes() {
    const response = await fetch('http://localhost:9000/api/recipes');

    if (!response.ok) {
        throw new Error('Failed to fetch recipes');
    }

    const data = await response.json();
    return data;
}

// For single recipe by ID
export async function fetchRecipe(id) {
    const response = await fetch(`http://localhost:9000/api/recipes/${id}`);
    if (!response.ok) {
        throw new Error('Failed to fetch recipe');
    }
    const data = await response.json();
    return data;
}

export const deleteRecipe = async (id) => {
    const res = await fetch(`http://localhost:9000/api/recipes/${id}`, {
        method: 'DELETE',
    });

    if (!res.ok) {
        throw new Error('Failed to delete recipe');
    }
};

export const duplicateRecipe = async (id) => {
    const res = await fetch(`http://localhost:9000/api/recipes/${id}/duplicate`, {
        method: 'POST',
    });
    if (!res.ok) throw new Error('Failed to duplicate recipe');
    return res.json();
};