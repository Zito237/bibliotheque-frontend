import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FiBook, 
  FiUser, 
  FiCalendar, 
  FiClock,
  FiAlertCircle,
  FiCheckCircle,
  FiRefreshCw
} from 'react-icons/fi';
import { formatDistanceToNow, isPast, isToday, differenceInDays } from 'date-fns';
import { fr } from 'date-fns/locale';
import './empruntCard.css';

const EmpruntCard = ({ emprunt, onReturn, onExtend }) => {
  const dateEmprunt = new Date(emprunt.dateEmprunt);
  const dateRetourPrevue = new Date(emprunt.dateRetourPrevue);
  const dateRetourEffective = emprunt.dateRetourEffective ? new Date(emprunt.dateRetourEffective) : null;
  
  const isReturned = emprunt.statut === 'RETOURNE';
  const isOverdue = !isReturned && isPast(dateRetourPrevue);
  const isDueToday = !isReturned && isToday(dateRetourPrevue);
  const daysOverdue = isOverdue ? differenceInDays(new Date(), dateRetourPrevue) : 0;
  
  const calculatePenalty = () => {
    if (!isOverdue || isReturned) return 0;
    return daysOverdue * 0.50; // 0.50€ par jour de retard
  };
  
  const penalty = calculatePenalty();

  const getStatusInfo = () => {
    if (isReturned) {
      return {
        label: 'Retourné',
        color: 'success',
        icon: <FiCheckCircle />
      };
    }
    
    if (isOverdue) {
      return {
        label: `En retard (${daysOverdue}j)`,
        color: 'danger',
        icon: <FiAlertCircle />
      };
    }
    
    if (isDueToday) {
      return {
        label: 'À retourner aujourd\'hui',
        color: 'warning',
        icon: <FiClock />
      };
    }
    
    return {
      label: 'En cours',
      color: 'info',
      icon: <FiCalendar />
    };
  };
  
  const statusInfo = getStatusInfo();

  return (
    <div className={`emprunt-card ${statusInfo.color} ${isOverdue ? 'overdue' : ''}`}>
      <div className="emprunt-header">
        <div className="emprunt-status">
          <span className={`status-badge ${statusInfo.color}`}>
            {statusInfo.icon} {statusInfo.label}
          </span>
        </div>
        
        {isOverdue && (
          <div className="emprunt-penalty">
            <span className="penalty-amount">{penalty.toFixed(2)}€</span>
            <small>Pénalité de retard</small>
          </div>
        )}
      </div>

      <div className="emprunt-content">
        <div className="livre-info">
          <div className="livre-icon">
            <FiBook />
          </div>
          <div className="livre-details">
            <h4>
              <Link to={`/livres/${emprunt.livre.id}`}>
                {emprunt.livre.titre}
              </Link>
            </h4>
            <p className="livre-author">{emprunt.livre.auteur}</p>
            <p className="livre-isbn">ISBN: {emprunt.livre.isbn}</p>
          </div>
        </div>

        <div className="membre-info">
          <div className="membre-icon">
            <FiUser />
          </div>
          <div className="membre-details">
            <h5>
              <Link to={`/membres/${emprunt.membre.id}`}>
                {emprunt.membre.prenom} {emprunt.membre.nom}
              </Link>
            </h5>
            <p className="membre-email">{emprunt.membre.email}</p>
            <p className="membre-id">#{emprunt.membre.numero}</p>
          </div>
        </div>

        <div className="emprunt-dates">
          <div className="date-group">
            <div className="date-item">
              <span className="date-label">Date d'emprunt:</span>
              <span className="date-value">
                {dateEmprunt.toLocaleDateString()}
              </span>
            </div>
            
            <div className="date-item">
              <span className="date-label">Retour prévu:</span>
              <span className={`date-value ${isOverdue ? 'overdue' : ''}`}>
                {dateRetourPrevue.toLocaleDateString()}
                {!isReturned && (
                  <small>
                    ({formatDistanceToNow(dateRetourPrevue, { 
                      addSuffix: true,
                      locale: fr 
                    })})
                  </small>
                )}
              </span>
            </div>
            
            {isReturned && dateRetourEffective && (
              <div className="date-item">
                <span className="date-label">Retour effectif:</span>
                <span className="date-value">
                  {dateRetourEffective.toLocaleDateString()}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="emprunt-actions">
        {!isReturned && (
          <>
            <button
              onClick={() => onReturn && onReturn(emprunt.id)}
              className="btn btn-success btn-sm"
            >
              <FiCheckCircle /> Retourner
            </button>
            
            {!emprunt.prolonge && !isOverdue && (
              <button
                onClick={() => onExtend && onExtend(emprunt.id)}
                className="btn btn-warning btn-sm"
              >
                <FiRefreshCw /> Prolonger
              </button>
            )}
          </>
        )}
        
        <Link 
          to={`/emprunts/${emprunt.id}`}
          className="btn btn-info btn-sm"
        >
          Détails
        </Link>
        
        <Link 
          to={`/livres/${emprunt.livre.id}`}
          className="btn btn-secondary btn-sm"
        >
          Voir le livre
        </Link>
      </div>
    </div>
  );
};

export default EmpruntCard;