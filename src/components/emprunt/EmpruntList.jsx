import React, { useState } from 'react';
import EmpruntCard from './EmpruntCard';
import { FiGrid, FiList } from 'react-icons/fi';

const EmpruntList = ({ emprunts, onReturn, onExtend }) => {
  const [viewMode, setViewMode] = useState('grid'); // 'grid' ou 'list'

  if (viewMode === 'list') {
    return (
      <div className="emprunt-list-container">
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
        </div>

        <div className="list-view">
          <table className="emprunt-table">
            <thead>
              <tr>
                <th>Livre</th>
                <th>Membre</th>
                <th>Date emprunt</th>
                <th>Retour prévu</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {emprunts.map((emprunt) => (
                <tr key={emprunt.id} className={emprunt.statut === 'EN_RETARD' ? 'overdue' : ''}>
                  <td>
                    <div className="emprunt-cell">
                      <div className="emprunt-info-cell">
                        <strong>{emprunt.livre.titre}</strong>
                        <small>{emprunt.livre.auteur}</small>
                      </div>
                    </div>
                  </td>
                  <td>
                    {emprunt.membre.prenom} {emprunt.membre.nom}
                  </td>
                  <td>
                    {new Date(emprunt.dateEmprunt).toLocaleDateString()}
                  </td>
                  <td>
                    {new Date(emprunt.dateRetourPrevue).toLocaleDateString()}
                  </td>
                  <td>
                    <span className={`status-badge ${
                      emprunt.statut === 'RETOURNE' ? 'success' :
                      emprunt.statut === 'EN_RETARD' ? 'danger' :
                      emprunt.statut === 'EN_COURS' ? 'info' : 'warning'
                    }`}>
                      {emprunt.statut}
                    </span>
                  </td>
                  <td>
                    <div className="table-actions">
                      {emprunt.statut === 'EN_COURS' && (
                        <>
                          <button 
                            onClick={() => onReturn && onReturn(emprunt.id)}
                            className="btn btn-sm btn-success"
                          >
                            Retourner
                          </button>
                          {!emprunt.prolonge && (
                            <button 
                              onClick={() => onExtend && onExtend(emprunt.id)}
                              className="btn btn-sm btn-warning"
                            >
                              Prolonger
                            </button>
                          )}
                        </>
                      )}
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
    <div className="emprunt-list-container">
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
      </div>

      <div className="grid-view">
        {emprunts.map((emprunt) => (
          <EmpruntCard
            key={emprunt.id}
            emprunt={emprunt}
            onReturn={onReturn}
            onExtend={onExtend}
          />
        ))}
      </div>
    </div>
  );
};

export default EmpruntList;