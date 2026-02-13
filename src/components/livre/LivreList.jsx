import React, { useState } from 'react';
import LivreCard from './LivreCard';
import { FiGrid, FiList, FiFilter } from 'react-icons/fi';
import './livreList.css';

const LivreList = ({ livres, onDelete, onStatusChange }) => {
  const [viewMode, setViewMode] = useState('grid'); // 'grid' ou 'list'
  const [sortBy, setSortBy] = useState('titre');
  const [sortOrder, setSortOrder] = useState('asc');

  // Trier les livres
  const sortedLivres = [...livres].sort((a, b) => {
    let aValue = a[sortBy];
    let bValue = b[sortBy];
    
    if (sortBy === 'anneePublication') {
      aValue = parseInt(aValue);
      bValue = parseInt(bValue);
    }
    
    if (sortOrder === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  if (viewMode === 'list') {
    return (
      <div className="livre-list-container">
        <div className="list-controls">
          <div className="view-toggle">
            <button
              className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
              title="Vue grille"
            >
              <FiGrid />
            </button>
            <button
              className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => setViewMode('list')}
              title="Vue liste"
            >
              <FiList />
            </button>
          </div>
          
          <div className="sort-controls">
            <span>Trier par:</span>
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select"
            >
              <option value="titre">Titre</option>
              <option value="auteur">Auteur</option>
              <option value="anneePublication">Année</option>
              <option value="categorie">Catégorie</option>
              <option value="disponible">Disponibilité</option>
            </select>
            <button
              onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
              className="sort-order-btn"
            >
              {sortOrder === 'asc' ? '↑' : '↓'}
            </button>
          </div>
        </div>

        <div className="list-view">
          <table className="livre-table">
            <thead>
              <tr>
                <th onClick={() => handleSort('titre')}>
                  Titre {sortBy === 'titre' && (sortOrder === 'asc' ? '↑' : '↓')}
                </th>
                <th onClick={() => handleSort('auteur')}>
                  Auteur {sortBy === 'auteur' && (sortOrder === 'asc' ? '↑' : '↓')}
                </th>
                <th onClick={() => handleSort('categorie')}>
                  Catégorie {sortBy === 'categorie' && (sortOrder === 'asc' ? '↑' : '↓')}
                </th>
                <th onClick={() => handleSort('anneePublication')}>
                  Année {sortBy === 'anneePublication' && (sortOrder === 'asc' ? '↑' : '↓')}
                </th>
                <th>ISBN</th>
                <th onClick={() => handleSort('disponible')}>
                  Statut {sortBy === 'disponible' && (sortOrder === 'asc' ? '↑' : '↓')}
                </th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {sortedLivres.map((livre) => (
                <tr key={livre.id} className={!livre.disponible ? 'non-disponible' : ''}>
                  <td>
                    <div className="livre-cell">
                      {livre.imageCouverture && (
                        <img 
                          src={`${process.env.REACT_APP_API_URL}/uploads/${livre.imageCouverture}`}
                          alt={livre.titre}
                          className="table-cover"
                        />
                      )}
                      <div className="livre-info-cell">
                        <strong>{livre.titre}</strong>
                        <small>{livre.editeur}</small>
                      </div>
                    </div>
                  </td>
                  <td>{livre.auteur}</td>
                  <td>
                    <span className="category-badge">{livre.categorie}</span>
                  </td>
                  <td>{livre.anneePublication}</td>
                  <td>
                    <code>{livre.isbn}</code>
                  </td>
                  <td>
                    <span className={`status-badge ${livre.disponible ? 'disponible' : 'emprunte'}`}>
                      {livre.disponible ? 'Disponible' : 'Emprunté'}
                    </span>
                  </td>
                  <td>
                    <div className="table-actions">
                      <a href={`/livres/${livre.id}`} className="btn btn-sm btn-info">
                        Détails
                      </a>
                      <a href={`/livres/${livre.id}/modifier`} className="btn btn-sm btn-secondary">
                        Modifier
                      </a>
                      <button 
                        onClick={() => onDelete && onDelete(livre.id)}
                        className="btn btn-sm btn-danger"
                      >
                        Supprimer
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // Vue grille
  return (
    <div className="livre-list-container">
      <div className="list-controls">
        <div className="view-toggle">
          <button
            className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
            title="Vue grille"
          >
            <FiGrid />
          </button>
          <button
            className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
            title="Vue liste"
          >
            <FiList />
          </button>
        </div>
        
        <div className="sort-controls">
          <span>Trier par:</span>
          <select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            className="sort-select"
          >
            <option value="titre">Titre</option>
            <option value="auteur">Auteur</option>
            <option value="anneePublication">Année</option>
            <option value="categorie">Catégorie</option>
          </select>
          <button
            onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
            className="sort-order-btn"
          >
            {sortOrder === 'asc' ? '↑' : '↓'}
          </button>
        </div>
      </div>

      <div className="grid-view">
        {sortedLivres.map((livre) => (
          <LivreCard
            key={livre.id}
            livre={livre}
            onDelete={onDelete}
            onStatusChange={onStatusChange}
          />
        ))}
      </div>
    </div>
  );
};

export default LivreList;