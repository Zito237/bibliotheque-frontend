import React, { useState } from 'react';
import MembreCard from './MembreCard';
import { FiGrid, FiList, FiUserPlus } from 'react-icons/fi';
import './membreList.css';

const MembreList = ({ membres, onDelete, onStatusChange }) => {
  const [viewMode, setViewMode] = useState('grid'); // 'grid' ou 'list'
  const [sortBy, setSortBy] = useState('nom');
  const [sortOrder, setSortOrder] = useState('asc');

  // Trier les membres
  const sortedMembres = [...membres].sort((a, b) => {
    let aValue = a[sortBy];
    let bValue = b[sortBy];
    
    if (sortBy === 'dateInscription') {
      aValue = new Date(aValue);
      bValue = new Date(bValue);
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
      <div className="membre-list-container">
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
              <option value="nom">Nom</option>
              <option value="dateInscription">Date d'inscription</option>
              <option value="empruntsActifs">Emprunts actifs</option>
              <option value="actif">Statut</option>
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
          <table className="membre-table">
            <thead>
              <tr>
                <th onClick={() => handleSort('nom')}>
                  Membre {sortBy === 'nom' && (sortOrder === 'asc' ? '↑' : '↓')}
                </th>
                <th onClick={() => handleSort('dateInscription')}>
                  Inscription {sortBy === 'dateInscription' && (sortOrder === 'asc' ? '↑' : '↓')}
                </th>
                <th>Contact</th>
                <th onClick={() => handleSort('empruntsActifs')}>
                  Emprunts {sortBy === 'empruntsActifs' && (sortOrder === 'asc' ? '↑' : '↓')}
                </th>
                <th>Retards</th>
                <th onClick={() => handleSort('actif')}>
                  Statut {sortBy === 'actif' && (sortOrder === 'asc' ? '↑' : '↓')}
                </th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {sortedMembres.map((membre) => (
                <tr key={membre.id} className={!membre.actif ? 'inactif' : ''}>
                  <td>
                    <div className="membre-cell">
                      <div className="membre-avatar-small">
                        {membre.nom.charAt(0)}{membre.prenom.charAt(0)}
                      </div>
                      <div className="membre-info-cell">
                        <strong>{membre.prenom} {membre.nom}</strong>
                        <small>#{membre.numero}</small>
                      </div>
                    </div>
                  </td>
                  <td>
                    {new Date(membre.dateInscription).toLocaleDateString()}
                  </td>
                  <td>
                    <div className="contact-info">
                      <div>{membre.email}</div>
                      <small>{membre.telephone || 'Non renseigné'}</small>
                    </div>
                  </td>
                  <td>
                    <span className={`emprunt-count ${membre.empruntsActifs > 0 ? 'has-emprunts' : ''}`}>
                      {membre.empruntsActifs || 0}
                    </span>
                  </td>
                  <td>
                    {membre.retards > 0 ? (
                      <span className="retard-badge">{membre.retards} retards</span>
                    ) : (
                      <span className="no-retard">À jour</span>
                    )}
                  </td>
                  <td>
                    <span className={`status-badge ${membre.actif ? 'actif' : 'inactif'}`}>
                      {membre.actif ? 'Actif' : 'Inactif'}
                    </span>
                  </td>
                  <td>
                    <div className="table-actions">
                      <a href={`/membres/${membre.id}`} className="btn btn-sm btn-info">
                        Profil
                      </a>
                      <a href={`/emprunts/nouveau?membre=${membre.id}`} className="btn btn-sm btn-primary">
                        <FiUserPlus />
                      </a>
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
    <div className="membre-list-container">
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
            <option value="nom">Nom</option>
            <option value="dateInscription">Date d'inscription</option>
            <option value="empruntsActifs">Emprunts actifs</option>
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
        {sortedMembres.map((membre) => (
          <MembreCard
            key={membre.id}
            membre={membre}
            onDelete={onDelete}
            onStatusChange={onStatusChange}
          />
        ))}
      </div>
    </div>
  );
};

export default MembreList;