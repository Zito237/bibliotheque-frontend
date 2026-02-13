import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FiBook, 
  FiUser, 
  FiCalendar, 
  FiClock,
  FiBell,
  FiCheckCircle,
  FiXCircle,
  FiAlertCircle
} from 'react-icons/fi';
import { formatDistanceToNow } from 'date-fns';
import { fr } from 'date-fns/locale';
import './reservationCard.css';

const ReservationCard = ({ reservation, onCancel, onNotify }) => {
  const dateReservation = new Date(reservation.dateReservation);
  const dateExpiration = reservation.dateExpiration ? new Date(reservation.dateExpiration) : null;
  const dateNotification = reservation.dateNotification ? new Date(reservation.dateNotification) : null;
  
  const getStatusInfo = () => {
    switch (reservation.statut) {
      case 'ACTIVE':
        return {
          label: 'Active',
          color: 'info',
          icon: <FiClock />
        };
      case 'EN_ATTENTE':
        return {
          label: 'En attente',
          color: 'warning',
          icon: <FiAlertCircle />
        };
      case 'TERMINEE':
        return {
          label: 'Terminée',
          color: 'success',
          icon: <FiCheckCircle />
        };
      case 'ANNULEE':
        return {
          label: 'Annulée',
          color: 'danger',
          icon: <FiXCircle />
        };
      default:
        return {
          label: 'Inconnu',
          color: 'secondary',
          icon: <FiAlertCircle />
        };
    }
  };
  
  const statusInfo = getStatusInfo();
  const isActive = reservation.statut === 'ACTIVE';
  const isWaiting = reservation.statut === 'EN_ATTENTE';
  const canNotify = isActive && reservation.livre.disponible && !dateNotification;

  return (
    <div className={`reservation-card ${statusInfo.color}`}>
      <div className="reservation-header">
        <div className="reservation-status">
          <span className={`status-badge ${statusInfo.color}`}>
            {statusInfo.icon} {statusInfo.label}
          </span>
        </div>
        
        <div className="reservation-priority">
          <span className="priority-badge">
            Priorité: #{reservation.position || 1}
          </span>
        </div>
      </div>

      <div className="reservation-content">
        <div className="livre-info">
          <div className="livre-icon">
            <FiBook />
          </div>
          <div className="livre-details">
            <h4>
              <Link to={`/livres/${reservation.livre.id}`}>
                {reservation.livre.titre}
              </Link>
            </h4>
            <p className="livre-author">{reservation.livre.auteur}</p>
            <p className="livre-status">
              Statut: {reservation.livre.disponible ? 'Disponible' : 'Emprunté'}
            </p>
          </div>
        </div>

        <div className="membre-info">
          <div className="membre-icon">
            <FiUser />
          </div>
          <div className="membre-details">
            <h5>
              <Link to={`/membres/${reservation.membre.id}`}>
                {reservation.membre.prenom} {reservation.membre.nom}
              </Link>
            </h5>
            <p className="membre-email">{reservation.membre.email}</p>
            <p className="membre-id">#{reservation.membre.numero}</p>
          </div>
        </div>

        <div className="reservation-details">
          <div className="detail-group">
            <div className="detail-item">
              <span className="detail-label">Date de réservation:</span>
              <span className="detail-value">
                {dateReservation.toLocaleDateString()}
                <small>
                  ({formatDistanceToNow(dateReservation, { 
                    addSuffix: true,
                    locale: fr 
                  })})
                </small>
              </span>
            </div>
            
            {dateExpiration && (
              <div className="detail-item">
                <span className="detail-label">Expire le:</span>
                <span className="detail-value">
                  {dateExpiration.toLocaleDateString()}
                  {isActive && (
                    <small>
                      ({formatDistanceToNow(dateExpiration, { 
                        addSuffix: true,
                        locale: fr 
                      })})
                    </small>
                  )}
                </span>
              </div>
            )}
            
            {dateNotification && (
              <div className="detail-item">
                <span className="detail-label">Notifié le:</span>
                <span className="detail-value">
                  {dateNotification.toLocaleDateString()}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="reservation-actions">
        {(isActive || isWaiting) && (
          <button
            onClick={() => onCancel && onCancel(reservation.id)}
            className="btn btn-danger btn-sm"
          >
            <FiXCircle /> Annuler
          </button>
        )}
        
        {canNotify && (
          <button
            onClick={() => onNotify && onNotify(reservation.id)}
            className="btn btn-success btn-sm"
          >
            <FiBell /> Notifier
          </button>
        )}
        
        <Link 
          to={`/reservations/${reservation.id}`}
          className="btn btn-info btn-sm"
        >
          Détails
        </Link>
        
        <Link 
          to={`/livres/${reservation.livre.id}`}
          className="btn btn-secondary btn-sm"
        >
          Voir le livre
        </Link>
      </div>
    </div>
  );
};

export default ReservationCard;