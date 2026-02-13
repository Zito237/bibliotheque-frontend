import React from 'react';
import { Link } from 'react-router-dom';
import { FiUser, FiMail, FiPhone, FiCalendar, FiAlertCircle } from 'react-icons/fi';
import { membreService } from '../../api/membreService';
import './membreCard.css';

const MembreCard = ({ membre, onDelete, onStatusChange }) => {
  const handleToggleStatus = async () => {
    try {
      const newStatus = !membre.actif;
      await membreService.updateMembre(membre.id, { actif: newStatus });
      onStatusChange?.(membre.id, newStatus);
    } catch (error) {
      console.error('Erreur lors du changement de statut:', error);
    }
  };

  const calculatePenalties = () => {
    // Logique de calcul des pénalités
    return membre.penalites || 0;
  };

  const penalties = calculatePenalties();
  const isOverdue = penalties > 0;

  return (
    <div className={`membre-card ${!membre.actif ? 'inactif' : ''} ${isOverdue ? 'en-retard' : ''}`}>
      <div className="membre-header">
        <div className="membre-avatar">
          {membre.nom.charAt(0)}{membre.prenom.charAt(0)}
        </div>
        <div className="membre-info">
          <h3 className="membre-nom">
            <Link to={`/membres/${membre.id}`}>
              {membre.prenom} {membre.nom}
            </Link>
          </h3>
          <p className="membre-numero">#{membre.numero}</p>
          <div className="membre-status">
            <span className={`status-badge ${membre.actif ? 'actif' : 'inactif'}`}>
              {membre.actif ? 'Actif' : 'Inactif'}
            </span>
            {isOverdue && (
              <span className="penalty-badge">
                <FiAlertCircle /> {penalties.toFixed(2)}€
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="membre-details">
        <div className="detail-item">
          <FiMail className="detail-icon" />
          <span className="detail-text">{membre.email}</span>
        </div>
        <div className="detail-item">
          <FiPhone className="detail-icon" />
          <span className="detail-text">{membre.telephone || 'Non renseigné'}</span>
        </div>
        <div className="detail-item">
          <FiCalendar className="detail-icon" />
          <span className="detail-text">
            Inscrit le {new Date(membre.dateInscription).toLocaleDateString()}
          </span>
        </div>
      </div>

      <div className="membre-stats">
        <div className="stat-item">
          <span className="stat-label">Emprunts actifs</span>
          <span className="stat-value">{membre.empruntsActifs || 0}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Retours en retard</span>
          <span className="stat-value">{membre.retards || 0}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Réservations</span>
          <span className="stat-value">{membre.reservations || 0}</span>
        </div>
      </div>

      <div className="membre-actions">
        <Link 
          to={`/membres/${membre.id}`}
          className="btn btn-info btn-sm"
        >
          Profil
        </Link>
        
        <Link 
          to={`/membres/${membre.id}/modifier`}
          className="btn btn-secondary btn-sm"
        >
          Modifier
        </Link>
        
        <button 
          onClick={handleToggleStatus}
          className={`btn btn-sm ${membre.actif ? 'btn-warning' : 'btn-success'}`}
        >
          {membre.actif ? 'Désactiver' : 'Activer'}
        </button>
        
        <Link 
          to={`/emprunts/nouveau?membre=${membre.id}`}
          className="btn btn-primary btn-sm"
        >
          Nouvel emprunt
        </Link>
        
        <button 
          onClick={() => onDelete && onDelete(membre.id)}
          className="btn btn-danger btn-sm"
        >
          Supprimer
        </button>
      </div>
    </div>
  );
};

export default MembreCard;