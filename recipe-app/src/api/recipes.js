// Recipe fetch
export async function fetchRecipes() {
  const response = await fetch('http://localhost:9000/api/recipes', {credentials: "include"});

  const contentType = response.headers.get('content-type');
  const text = await response.text();

  console.log("Raw response text:", text); // 👈 See what you're actually getting

  if (!response.ok) {
    throw new Error(`Server responded with status ${response.status}`);
  }

  if (!contentType || !contentType.includes('application/json')) {
    throw new Error(`Expected JSON but got: ${contentType}`);
  }

  return JSON.parse(text);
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