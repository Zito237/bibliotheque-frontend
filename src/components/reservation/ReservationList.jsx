import React, { useState } from 'react';
import ReservationCard from './ReservationCard';
import { FiGrid, FiList } from 'react-icons/fi';

const ReservationList = ({ reservations, onCancel, onNotify }) => {
  const [viewMode, setViewMode] = useState('grid'); // 'grid' ou 'list'

  if (viewMode === 'list') {
    return (
      <div className="reservation-list-container">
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
          <table className="reservation-table">
            <thead>
              <tr>
                <th>Livre</th>
                <th>Membre</th>
                <th>Date réservation</th>
                <th>Statut</th>
                <th>Priorité</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {reservations.map((reservation) => (
                <tr key={reservation.id}>
                  <td>
                    <div className="reservation-cell">
                      <div className="reservation-info-cell">
                        <strong>{reservation.livre.titre}</strong>
                        <small>{reservation.livre.auteur}</small>
                      </div>
                    </div>
                  </td>
                  <td>
                    {reservation.membre.prenom} {reservation.membre.nom}
                  </td>
                  <td>
                    {new Date(reservation.dateReservation).toLocaleDateString()}
                  </td>
                  <td>
                    <span className={`status-badge ${
                      reservation.statut === 'ACTIVE' ? 'info' :
                      reservation.statut === 'TERMINEE' ? 'success' :
                      reservation.statut === 'ANNULEE' ? 'danger' : 'warning'
                    }`}>
                      {reservation.statut}
                    </span>
                  </td>
                  <td>
                    <span className="priority-badge">
                      #{reservation.position || 1}
                    </span>
                  </td>
                  <td>
                    <div className="table-actions">
                      {(reservation.statut === 'ACTIVE' || reservation.statut === 'EN_ATTENTE') && (
                        <button 
                          onClick={() => onCancel && onCancel(reservation.id)}
                          className="btn btn-sm btn-danger"
                        >
                          Annuler
                        </button>
                      )}
                      {reservation.statut === 'ACTIVE' && reservation.livre.disponible && !reservation.dateNotification && (
                        <button 
                          onClick={() => onNotify && onNotify(reservation.id)}
                          className="btn btn-sm btn-success"
                        >
                          Notifier
                        </button>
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
    <div className="reservation-list-container">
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
        {reservations.map((reservation) => (
          <ReservationCard
            key={reservation.id}
            reservation={reservation}
            onCancel={onCancel}
            onNotify={onNotify}
          />
        ))}
      </div>
    </div>
  );
};

export default ReservationList;