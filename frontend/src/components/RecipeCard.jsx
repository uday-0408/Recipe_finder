import React from 'react';
import { Link } from 'react-router-dom';

const RecipeCard = ({ recipe, showPrice = false, showNutrition = false }) => {
  const {
    id,
    title,
    image,
    readyInMinutes,
    servings,
    healthScore,
    spoonacularScore,
    pricePerServing,
    cuisines = [],
    diets = [],
    summary
  } = recipe;

  const truncateText = (text, maxLength = 100) => {
    if (!text) return '';
    const cleanText = text.replace(/<[^>]*>/g, ''); // Remove HTML tags
    return cleanText.length > maxLength ? cleanText.substring(0, maxLength) + '...' : cleanText;
  };

  return (
    <div className="card h-100 shadow-sm hover:shadow-lg transition-shadow duration-300">
      <div className="position-relative">
        <img
          src={image || 'https://via.placeholder.com/312x231?text=No+Image'}
          className="card-img-top"
          alt={title}
          style={{ height: '200px', objectFit: 'cover' }}
        />
        {healthScore && (
          <span className="position-absolute top-0 end-0 m-2 badge bg-success">
            Health: {healthScore}
          </span>
        )}
        {showPrice && pricePerServing && (
          <span className="position-absolute top-0 start-0 m-2 badge bg-warning text-dark">
            ${(pricePerServing / 100).toFixed(2)}/serving
          </span>
        )}
      </div>
      
      <div className="card-body d-flex flex-column">
        <h5 className="card-title text-truncate" title={title}>
          {title}
        </h5>
        
        {summary && (
          <p className="card-text text-muted small flex-grow-1">
            {truncateText(summary, 80)}
          </p>
        )}
        
        <div className="row text-center text-muted small mb-3">
          {readyInMinutes && (
            <div className="col-4">
              <i className="fas fa-clock text-primary"></i>
              <br />
              {readyInMinutes}m
            </div>
          )}
          {servings && (
            <div className="col-4">
              <i className="fas fa-users text-success"></i>
              <br />
              {servings} servings
            </div>
          )}
          {spoonacularScore && (
            <div className="col-4">
              <i className="fas fa-star text-warning"></i>
              <br />
              {Math.round(spoonacularScore)}%
            </div>
          )}
        </div>
        
        {(cuisines.length > 0 || diets.length > 0) && (
          <div className="mb-3">
            {cuisines.slice(0, 2).map((cuisine, index) => (
              <span key={index} className="badge bg-info text-dark me-1 mb-1">
                {cuisine}
              </span>
            ))}
            {diets.slice(0, 2).map((diet, index) => (
              <span key={index} className="badge bg-success me-1 mb-1">
                {diet}
              </span>
            ))}
          </div>
        )}
        
        <div className="mt-auto">
          <Link 
            to={`/recipe/${id}`} 
            className="btn btn-primary w-100"
          >
            <i className="fas fa-eye me-2"></i>
            View Recipe
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;