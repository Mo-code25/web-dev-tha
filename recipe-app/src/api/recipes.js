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

export const deleteRecipe = async (id, token) => {
  const res = await fetch(`http://localhost:9000/api/recipes/${id}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Basic ${token}`,
    },
  });

    if (!res.ok) {
        throw new Error('Failed to delete recipe');
    }
};

export const duplicateRecipe = async (id, token) => {
  const res = await fetch(`http://localhost:9000/api/recipes/${id}/duplicate`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${token}`,
    },
  });
    if (!res.ok) throw new Error('Failed to duplicate recipe');
    return res.json();
};