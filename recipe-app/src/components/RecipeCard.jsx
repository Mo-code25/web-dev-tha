import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './RecipeCard.css';
import { useAdminAuth } from '../context/AdminAuthContext';


const RecipeCard = ({ recipe, onDelete, onDuplicate }) => {
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();
  const { auth } = useAdminAuth();


  const handleShare = (e) => {
    e.stopPropagation(); // Prevent click from bubbling to card
    const recipeUrl = `${window.location.origin}/recipes/${recipe.id}`;
    navigator.clipboard.writeText(recipeUrl)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      })
      .catch(err => {
        console.error('Failed to copy URL:', err);
      });
  };

  const handleCardClick = () => {
    navigate(`/recipes/${recipe.id}`);
  };

  const handleButtonClick = (e, action) => {
    e.stopPropagation();
    action();
  };

  const getImageSrc = () => {
    if (!recipe.image) return '/placeholder.png';
    if (recipe.image.startsWith('/uploads') || recipe.image.startsWith('uploads')) {
      return `http://localhost:9000${recipe.image.startsWith('/') ? recipe.image : '/' + recipe.image}`;
    }
    return `http://localhost:9000/uploads/${recipe.image}`;
  };

  return (
    <div className="recipe-card clickable" onClick={handleCardClick}>
      <div className="recipe-image-container">
        <img
          src={getImageSrc()}
          alt={recipe.title}
          className="recipe-image"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = '/placeholder.png';
          }}
        />

        {/* Share Icon */}
        <button onClick={handleShare} title="Share Recipe" className="icon-button share-button">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="black">
            <circle cx="18" cy="5" r="3" />
            <circle cx="6" cy="12" r="3" />
            <circle cx="18" cy="19" r="3" />
            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" stroke="black" strokeWidth="2" />
            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" stroke="black" strokeWidth="2" />
          </svg>
        </button>

        {/* Favorite Icon */}
        <Link to="/favorites" className="favorite-button" title="Add to favorites" onClick={(e) => e.stopPropagation()}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="heart-icon">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </Link>

        {copied && <span className="copy-tooltip">Link copied!</span>}
      </div>

      <h3 className="recipe-title">{recipe.title}</h3>
      <p className="recipe-description">{recipe.description}</p>
      <p><strong>Prep Time:</strong> {recipe.prep_time} minutes</p>
      <p><strong>Cook Time:</strong> {recipe.cook_time} minutes</p>

      <div className="recipe-actions">
        <Link
          to={`/recipes/${recipe.id}`}
          className="recipe-button view-button"
          onClick={(e) => e.stopPropagation()}
        >
          View
        </Link>

        {auth && (
          <>
            <button
              className="recipe-button delete-button"
              onClick={(e) => handleButtonClick(e, () => onDelete(recipe.id))}
            >
              Delete
            </button>
            <button
              className="recipe-button duplicate-button"
              onClick={(e) => handleButtonClick(e, () => onDuplicate(recipe.id))}
            >
              Duplicate
            </button>
            <Link
              to={`/edit/${recipe.id}`}
              className="recipe-button edit-button"
              onClick={(e) => e.stopPropagation()}
            >
              Edit
            </Link>
          </>
        )}
      </div>
    </div>
  );
};

export default RecipeCard;

