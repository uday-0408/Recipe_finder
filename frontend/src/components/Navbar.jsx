import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  
  const isActive = (path) => location.pathname === path;
  
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-lg">
      <div className="container">
        <Link className="navbar-brand fw-bold text-white" to="/">
          <i className="fas fa-utensils me-2"></i>
          Recipe Finder
        </Link>
        
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link 
                className={`nav-link ${isActive('/') ? 'active' : ''}`} 
                to="/"
              >
                <i className="fas fa-home me-1"></i>Home
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                className={`nav-link ${isActive('/search') ? 'active' : ''}`} 
                to="/search"
              >
                <i className="fas fa-search me-1"></i>Search Recipes
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                className={`nav-link ${isActive('/random') ? 'active' : ''}`} 
                to="/random"
              >
                <i className="fas fa-dice me-1"></i>Random Recipes
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                className={`nav-link ${isActive('/ingredients') ? 'active' : ''}`} 
                to="/ingredients"
              >
                <i className="fas fa-apple-alt me-1"></i>By Ingredients
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                className={`nav-link ${isActive('/meal-planner') ? 'active' : ''}`} 
                to="/meal-planner"
              >
                <i className="fas fa-calendar-alt me-1"></i>Meal Planner
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                className={`nav-link ${isActive('/wine-pairing') ? 'active' : ''}`} 
                to="/wine-pairing"
              >
                <i className="fas fa-wine-glass me-1"></i>Wine Pairing
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;