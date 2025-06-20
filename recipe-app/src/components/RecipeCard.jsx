import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './RecipeCard.css';
import { useAdminAuth } from '../context/AdminAuthContext';
import { addToFavorites, removeFromFavorites, isFavorite } from "../utils/favorites";

const RecipeCard = ({ recipe, onDelete, onDuplicate, onFavoriteToggle, isFavoritesPage = false }) => {
  const [copied, setCopied] = useState(false);
  const [isFavorited, setIsFavorited] = useState(false);
  const [showFavoriteMessage, setShowFavoriteMessage] = useState(false);
  const navigate = useNavigate();
  const { auth } = useAdminAuth();

  useEffect(() => {
    setIsFavorited(isFavorite(recipe.id));
  }, [recipe.id]);

  const handleShare = (e) => {
    e.stopPropagation();
    const recipeUrl = `${window.location.origin}/recipes/${recipe.id}`;
    navigator.clipboard.writeText(recipeUrl)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      })
      .catch(err => console.error('Failed to copy URL:', err));
  };

  const handleFavorite = (e) => {
    e.stopPropagation();
    if (isFavorited) {
      removeFromFavorites(recipe.id);
      setIsFavorited(false);
      if (isFavoritesPage && onFavoriteToggle) {
        onFavoriteToggle(recipe.id);
      }
    } else {
      addToFavorites(recipe.id);
      setIsFavorited(true);
      setShowFavoriteMessage(true);
      setTimeout(() => setShowFavoriteMessage(false), 2000);
    }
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

        {/* Favorite Icon (Toggle) */}
        <button
          onClick={handleFavorite}
          className="favorite-button"
          title={isFavorited ? "Remove from favorites" : "Add to favorites"}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill={isFavorited ? "#dc3545" : "none"}
            stroke="#dc3545"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="heart-icon"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>

        {copied && <span className="copy-tooltip">Link copied!</span>}
        {showFavoriteMessage && <span className="favorite-message">Recipe saved to favorites!</span>}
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