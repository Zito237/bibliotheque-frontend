import React from 'react';
import { Link } from 'react-router-dom';
import { FiHome, FiArrowLeft, FiSearch } from 'react-icons/fi';
import './notFound.css';

const NotFound = () => {
  return (
    <div className="not-found">
      <div className="not-found-content">
        <div className="error-code">
          404
        </div>
        
        <h1 className="error-title">Page non trouvée</h1>
        
        <p className="error-message">
          La page que vous cherchez n'existe pas ou a été déplacée.
        </p>
        
        <div className="error-actions">
          <Link to="/" className="btn btn-primary">
            <FiHome /> Retour à l'accueil
          </Link>
          
          <button onClick={() => window.history.back()} className="btn btn-secondary">
            <FiArrowLeft /> Page précédente
          </button>
        </div>
        
        <div className="error-search">
          <h3>Rechercher sur le site</h3>
          <form className="search-form">
            <input
              type="text"
              placeholder="Que cherchez-vous ?"
              className="search-input"
            />
            <button type="submit" className="btn btn-info">
              <FiSearch /> Rechercher
            </button>
          </form>
        </div>
        
        <div className="error-links">
          <h4>Pages populaires</h4>
          <div className="links-grid">
            <Link to="/livres" className="link-item">
              📚 Catalogue des livres
            </Link>
            <Link to="/membres" className="link-item">
              👥 Gestion des membres
            </Link>
            <Link to="/emprunts" className="link-item">
              📖 Emprunts en cours
            </Link>
            <Link to="/dashboard" className="link-item">
              📊 Tableau de bord
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;