// Recipe fetch
export async function fetchRecipes() {
    const response = await fetch('http://localhost:5000/api/recipes');

    if (!response.ok) {
        throw new Error('Failed to fetch recipes');
    }

    const data = await response.json();
    return data;
}

// For single recipe by ID
export async function fetchRecipe(id) {
    const response = await fetch(`http://localhost:5000/api/recipes/${id}`);
    if (!response.ok) {
        throw new Error('Failed to fetch recipe');
    }
    const data = await response.json();
    return data;
}
