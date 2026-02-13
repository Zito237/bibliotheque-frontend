import React from 'react';
import { Link } from 'react-router-dom';
import { FiBookOpen, FiUser, FiCalendar, FiTag } from 'react-icons/fi';
import { livreService } from '../../api/livreService';
import './livreCard.css';

const LivreCard = ({ livre, onDelete, onStatusChange }) => {
  const handleEmprunter = async () => {
    try {
      // Implémenter la logique d'emprunt
      console.log('Emprunter le livre:', livre.id);
    } catch (error) {
      console.error('Erreur lors de l\'emprunt:', error);
    }
  };

  const handleReserver = async () => {
    try {
      // Implémenter la logique de réservation
      console.log('Réserver le livre:', livre.id);
    } catch (error) {
      console.error('Erreur lors de la réservation:', error);
    }
  };

  return (
    <div className={`livre-card ${!livre.disponible ? 'non-disponible' : ''}`}>
      <div className="livre-cover">
        {livre.imageCouverture ? (
          <img 
            src={`${process.env.REACT_APP_API_URL}/uploads/${livre.imageCouverture}`} 
            alt={livre.titre}
            className="cover-image"
          />
        ) : (
          <div className="cover-placeholder">
            <FiBookOpen className="placeholder-icon" />
          </div>
        )}
        <span className={`disponibility-badge ${livre.disponible ? 'disponible' : 'emprunte'}`}>
          {livre.disponible ? 'Disponible' : 'Emprunté'}
        </span>
      </div>

      <div className="livre-content">
        <div className="livre-header">
          <h3 className="livre-title">
            <Link to={`/livres/${livre.id}`}>{livre.titre}</Link>
          </h3>
          <p className="livre-isbn">ISBN: {livre.isbn}</p>
        </div>

        <div className="livre-info">
          <div className="info-item">
            <FiUser className="info-icon" />
            <span className="info-text">{livre.auteur}</span>
          </div>
          <div className="info-item">
            <FiCalendar className="info-icon" />
            <span className="info-text">{livre.anneePublication}</span>
          </div>
          <div className="info-item">
            <FiTag className="info-icon" />
            <span className="info-text">{livre.categorie}</span>
          </div>
        </div>

        <div className="livre-stats">
          <div className="stat-item">
            <span className="stat-label">Éditeur:</span>
            <span className="stat-value">{livre.editeur}</span>
          </div>
          {livre.nombreExemplaires && (
            <div className="stat-item">
              <span className="stat-label">Exemplaires:</span>
              <span className="stat-value">{livre.nombreExemplaires}</span>
            </div>
          )}
        </div>

        <div className="livre-actions">
          <Link 
            to={`/livres/${livre.id}`}
            className="btn btn-info btn-sm"
          >
            Détails
          </Link>
          
          <Link 
            to={`/livres/${livre.id}/modifier`}
            className="btn btn-secondary btn-sm"
          >
            Modifier
          </Link>
          
          {livre.disponible ? (
            <button 
              onClick={handleEmprunter}
              className="btn btn-success btn-sm"
            >
              Emprunter
            </button>
          ) : (
            <button 
              onClick={handleReserver}
              className="btn btn-warning btn-sm"
            >
              Réserver
            </button>
          )}
          
          <button 
            onClick={() => onDelete && onDelete(livre.id)}
            className="btn btn-danger btn-sm"
          >
            Supprimer
          </button>
        </div>
      </div>
    </div>
  );
};

export default LivreCard;