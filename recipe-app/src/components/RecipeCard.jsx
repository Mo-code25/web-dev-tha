import React from 'react';
import { Link } from 'react-router-dom'; // Import Link for navigation
import "./RecipeCard.css"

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
    <div className="recipe-card">
        <div className="recipe-image-container">
    
      <img
        src={recipe.image ? `http://localhost:9000${recipe.image}` : '/placeholder.png'}
        alt={recipe.title}
        className="recipe-image"
       
      />
<Link to="/favorites" className="favorite-button" title="Add to favorites">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="heart-icon"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </Link>
      </div>

      <h3 className="recipe-title">{recipe.title}</h3>
      <p className="recipe-description">{recipe.description}</p>
      <p><strong>Prep Time:</strong> {recipe.prep_time} minutes</p>
<p><strong>Cook Time:</strong> {recipe.cook_time} minutes</p>
      <div className="recipe-actions">
        <button
          onClick={() => onDelete(recipe.id)}
          className="recipe-button delete-button"
        >
          Delete
        </button>
        <button
          onClick={() => onDuplicate(recipe.id)}
          className="recipe-button duplicate-button"
        >
          Duplicate
        </button>

        {/* View Button */}
        <Link
          to={`/recipes/${recipe.id}`} // Link to RecipeDetailPage
        className="recipe-button view-button"
        >
          View
        </Link>

        {/* Edit Button */}
        <Link
          to={`/edit/${recipe.id}`} // Link to EditRecipePage
           className="recipe-button edit-button"
        >
          Edit
        </Link>
      </div>
    </div>
  );
};

export default RecipeCard;