import React from 'react';
import { FiFilter, FiSearch } from 'react-icons/fi';
import './livreFilters.css';

const LivreFilters = ({ filters, onFilterChange }) => {
  const categories = [
    'Toutes',
    'Roman',
    'Policier',
    'Science-fiction',
    'Fantasy',
    'Biographie',
    'Histoire',
    'Science',
    'Philosophie',
    'Art',
    'Jeunesse'
  ];

  const handleChange = (field, value) => {
    onFilterChange({
      ...filters,
      [field]: value
    });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    // La recherche est déjà gérée par le parent
  };

  return (
    <div className="livre-filters">
      <div className="filter-header">
        <FiFilter className="filter-icon" />
        <h3>Filtres de recherche</h3>
      </div>
      
      <form onSubmit={handleSearch} className="filter-form">
        <div className="filter-group">
          <label htmlFor="search">Recherche</label>
          <div className="search-input-wrapper">
            <FiSearch className="search-icon" />
            <input
              type="text"
              id="search"
              placeholder="Titre, auteur, ISBN..."
              value={filters.search || ''}
              onChange={(e) => handleChange('search', e.target.value)}
              className="search-input"
            />
          </div>
        </div>
        
        <div className="filter-row">
          <div className="filter-group">
            <label htmlFor="categorie">Catégorie</label>
            <select
              id="categorie"
              value={filters.categorie || ''}
              onChange={(e) => handleChange('categorie', e.target.value)}
              className="filter-select"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat === 'Toutes' ? '' : cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
          
          <div className="filter-group">
            <label htmlFor="disponible">Disponibilité</label>
            <select
              id="disponible"
              value={filters.disponible || ''}
              onChange={(e) => handleChange('disponible', e.target.value)}
              className="filter-select"
            >
              <option value="">Tous</option>
              <option value="true">Disponibles</option>
              <option value="false">Empruntés</option>
            </select>
          </div>
          
          <div className="filter-group">
            <label htmlFor="sort">Trier par</label>
            <select
              id="sort"
              value={filters.sort || 'titre'}
              onChange={(e) => handleChange('sort', e.target.value)}
              className="filter-select"
            >
              <option value="titre">Titre (A-Z)</option>
              <option value="titre_desc">Titre (Z-A)</option>
              <option value="auteur">Auteur (A-Z)</option>
              <option value="anneePublication_desc">Année (récent)</option>
              <option value="anneePublication_asc">Année (ancien)</option>
            </select>
          </div>
        </div>
        
        <div className="filter-actions">
          <button type="submit" className="btn btn-primary">
            Appliquer les filtres
          </button>
          <button
            type="button"
            onClick={() => onFilterChange({
              search: '',
              categorie: '',
              disponible: '',
              sort: 'titre'
            })}
            className="btn btn-secondary"
          >
            Réinitialiser
          </button>
        </div>
      </form>
    </div>
  );
};

export default LivreFilters;