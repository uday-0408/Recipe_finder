import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import RecipeCard from '../components/RecipeCard';
import { getRandomRecipes } from '../services/recipeApi';

const Home = () => {
  const [featuredRecipes, setFeaturedRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchFeaturedRecipes();
  }, []);

  const fetchFeaturedRecipes = async () => {
    try {
      console.log('=== HOME PAGE DEBUG - fetchFeaturedRecipes START ===');
      setLoading(true);
      const response = await getRandomRecipes({ number: 6 });
      console.log('Home page random recipes response:', response);
      setFeaturedRecipes(response.data.recipes || []);
      console.log('=== HOME PAGE DEBUG - fetchFeaturedRecipes SUCCESS ===');
    } catch (err) {
      console.log('=== HOME PAGE DEBUG - fetchFeaturedRecipes ERROR ===');
      console.log('Home page error:', err);
      console.log('Error response:', err.response?.data);
      console.log('Error status:', err.response?.status);
      console.log('=== HOME PAGE DEBUG - fetchFeaturedRecipes ERROR END ===');
      setError('Failed to load featured recipes');
      console.error('Error fetching featured recipes:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h1 className="display-4 fw-bold mb-4">
                Discover Amazing Recipes & Plan Your Meals
              </h1>
              <p className="lead mb-4">
                Find delicious recipes, plan your weekly meals, get nutrition insights, 
                and discover perfect wine pairings - all in one place!
              </p>
              <div className="d-flex flex-wrap gap-3">
                <Link to="/search" className="btn btn-light btn-lg">
                  <i className="fas fa-search me-2"></i>
                  Search Recipes
                </Link>
                <Link to="/random" className="btn btn-outline-light btn-lg">
                  <i className="fas fa-dice me-2"></i>
                  Surprise Me
                </Link>
              </div>
            </div>
            <div className="col-lg-6 text-center">
              <img 
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                alt="Delicious Food"
                className="img-fluid rounded-lg shadow-lg"
                style={{ maxHeight: '400px' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="display-5 fw-bold mb-4">Powerful Features</h2>
            <p className="lead text-muted">Everything you need for meal planning and recipe discovery</p>
          </div>
          
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm text-center p-4">
                <div className="card-body">
                  <div className="bg-primary bg-opacity-10 rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center" style={{width: '80px', height: '80px'}}>
                    <i className="fas fa-search fa-2x text-primary"></i>
                  </div>
                  <h5 className="card-title">Smart Recipe Search</h5>
                  <p className="card-text text-muted">
                    Search by ingredients, cuisine, diet, cooking time, and more with advanced filters.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm text-center p-4">
                <div className="card-body">
                  <div className="bg-success bg-opacity-10 rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center" style={{width: '80px', height: '80px'}}>
                    <i className="fas fa-calendar-alt fa-2x text-success"></i>
                  </div>
                  <h5 className="card-title">Meal Planning</h5>
                  <p className="card-text text-muted">
                    Plan your weekly meals, generate shopping lists, and maintain a balanced diet.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm text-center p-4">
                <div className="card-body">
                  <div className="bg-info bg-opacity-10 rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center" style={{width: '80px', height: '80px'}}>
                    <i className="fas fa-chart-pie fa-2x text-info"></i>
                  </div>
                  <h5 className="card-title">Nutrition Analysis</h5>
                  <p className="card-text text-muted">
                    Get detailed nutrition information, calorie counts, and health scores for every recipe.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm text-center p-4">
                <div className="card-body">
                  <div className="bg-warning bg-opacity-10 rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center" style={{width: '80px', height: '80px'}}>
                    <i className="fas fa-wine-glass fa-2x text-warning"></i>
                  </div>
                  <h5 className="card-title">Wine Pairing</h5>
                  <p className="card-text text-muted">
                    Discover perfect wine pairings for your meals and special occasions.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm text-center p-4">
                <div className="card-body">
                  <div className="bg-danger bg-opacity-10 rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center" style={{width: '80px', height: '80px'}}>
                    <i className="fas fa-apple-alt fa-2x text-danger"></i>
                  </div>
                  <h5 className="card-title">Ingredient-Based Search</h5>
                  <p className="card-text text-muted">
                    Find recipes based on ingredients you already have in your kitchen.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm text-center p-4">
                <div className="card-body">
                  <div className="bg-secondary bg-opacity-10 rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center" style={{width: '80px', height: '80px'}}>
                    <i className="fas fa-dice fa-2x text-secondary"></i>
                  </div>
                  <h5 className="card-title">Random Discovery</h5>
                  <p className="card-text text-muted">
                    Discover new and exciting recipes with our random recipe generator.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Recipes Section */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="display-5 fw-bold mb-4">Featured Recipes</h2>
            <p className="lead text-muted">Discover some amazing recipes to get you started</p>
          </div>
          
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="mt-3 text-muted">Loading featured recipes...</p>
            </div>
          ) : error ? (
            <div className="alert alert-warning text-center" role="alert">
              <i className="fas fa-exclamation-triangle me-2"></i>
              {error}
              <button 
                className="btn btn-outline-primary ms-3"
                onClick={fetchFeaturedRecipes}
              >
                Try Again
              </button>
            </div>
          ) : (
            <div className="row g-4">
              {featuredRecipes.map((recipe) => (
                <div key={recipe.id} className="col-md-6 col-lg-4">
                  <RecipeCard recipe={recipe} showPrice={true} />
                </div>
              ))}
            </div>
          )}
          
          <div className="text-center mt-5">
            <Link to="/search" className="btn btn-primary btn-lg">
              <i className="fas fa-arrow-right me-2"></i>
              Explore All Recipes
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;