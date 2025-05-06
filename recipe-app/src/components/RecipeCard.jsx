import React from 'react';
import { Link } from 'react-router-dom'; // Import Link for navigation

interface Recipe {
  id: number;
  title: string;
  description: string;
  image?: string;
}

interface RecipeCardProps {
  recipe: Recipe;
  onDelete: (id: number) => void;
  onDuplicate: (id: number) => void;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, onDelete, onDuplicate }) => {
  return (
    <div
      style={{
        border: '1px solid #ddd',
        borderRadius: '8px',
        padding: '1rem',
        backgroundColor: '#f9f9f9',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      }}
    >
      <img
        src={recipe.image ? `http://localhost:9000${recipe.image}` : 'https://via.placeholder.com/250'}
        alt={recipe.title}
        style={{
          width: '100%',
          height: '150px',
          objectFit: 'cover',
          borderRadius: '6px',
        }}
      />
      <h3 style={{ marginTop: '0.5rem' }}>{recipe.title}</h3>
      <p style={{ fontSize: '0.9rem', color: '#555' }}>{recipe.description}</p>
      <div style={{ marginTop: '1rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
        <button
          onClick={() => onDelete(recipe.id)}
          style={{
            backgroundColor: '#dc3545',
            color: '#fff',
            border: 'none',
            padding: '0.4rem 0.8rem',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Delete
        </button>
        <button
          onClick={() => onDuplicate(recipe.id)}
          style={{
            backgroundColor: '#ffc107',
            color: '#000',
            border: 'none',
            padding: '0.4rem 0.8rem',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Duplicate
        </button>

        {/* View Button */}
        <Link
          to={`/recipes/${recipe.id}`} // Link to RecipeDetailPage
          style={{
            backgroundColor: '#17a2b8',
            color: '#fff',
            padding: '0.4rem 0.8rem',
            borderRadius: '4px',
            textDecoration: 'none',
            cursor: 'pointer',
          }}
        >
          View
        </Link>

        {/* Edit Button */}
        <Link
          to={`/edit/${recipe.id}`} // Link to EditRecipePage
          style={{
            backgroundColor: '#007bff',
            color: '#fff',
            padding: '0.4rem 0.8rem',
            borderRadius: '4px',
            textDecoration: 'none',
            cursor: 'pointer',
          }}
        >
          Edit
        </Link>
      </div>
    </div>
  );
};

export default RecipeCard;