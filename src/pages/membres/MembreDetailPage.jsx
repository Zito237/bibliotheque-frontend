import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { membreService } from '../../api/membreService';
import { empruntService } from '../../api/empruntService';
import { reservationService } from '../../api/reservationService';
import Loader from '../../components/common/Loader';
import ErrorMessage from '../../components/common/ErrorMessage';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import { 
  FiArrowLeft, 
  FiEdit, 
  FiTrash2, 
  FiUser, 
  FiMail, 
  FiPhone,
  FiCalendar,
  FiMapPin,
  FiBook,
  FiClock,
  FiCheckCircle,
  FiXCircle
} from 'react-icons/fi';
import { useNotification } from '../../context/NotificationContext';

const MembreDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addNotification } = useNotification();
  const [membre, setMembre] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [emprunts, setEmprunts] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  useEffect(() => {
    fetchMembreDetails();
  }, [id]);

  const fetchMembreDetails = async () => {
    try {
      setLoading(true);
      const membreResponse = await membreService.getMembreById(id);
      setMembre(membreResponse.data);

      // Récupérer les emprunts du membre
      try {
        const empruntsResponse = await membreService.getEmpruntsHistory(id);
        setEmprunts(empruntsResponse.data || []);
      } catch (err) {
        console.error('Erreur lors du chargement des emprunts:', err);
      }

      // Récupérer les réservations du membre
      try {
        const reservationsResponse = await reservationService.getReservationsByMembre(id);
        setReservations(reservationsResponse.data || []);
      } catch (err) {
        console.error('Erreur lors du chargement des réservations:', err);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      await membreService.deleteMembre(id);
      addNotification({
        title: 'Succès',
        message: 'Membre supprimé avec succès',
        type: 'success'
      });
      navigate('/membres');
    } catch (err) {
      addNotification({
        title: 'Erreur',
        message: 'Erreur lors de la suppression du membre',
        type: 'error'
      });
    }
  };

  const handleNouvelEmprunt = () => {
    navigate(`/emprunts/nouveau?membre=${id}`);
  };

  const handleNouvelleReservation = () => {
    navigate(`/reservations/nouveau?membre=${id}`);
  };

  if (loading) return <Loader text="Chargement du membre..." />;
  if (error) return <ErrorMessage error={error} />;
  if (!membre) return <ErrorMessage error="Membre non trouvé" />;

  const empruntsActifs = emprunts.filter(e => e.statut === 'EN_COURS');
  const empruntsRetournes = emprunts.filter(e => e.statut === 'RETOURNE');
  const empruntsEnRetard = empruntsActifs.filter(e => 
    new Date(e.dateRetourPrevue) < new Date()
  );

  return (
    <div className="membre-detail-page">
      <div className="page-header">
        <button onClick={() => navigate('/membres')} className="btn btn-secondary">
          <FiArrowLeft /> Retour à la liste
        </button>
        <div className="header-actions">
          <Link to={`/membres/${id}/modifier`} className="btn btn-primary">
            <FiEdit /> Modifier
          </Link>
          <button onClick={() => setShowDeleteDialog(true)} className="btn btn-danger">
            <FiTrash2 /> Supprimer
          </button>
          <button onClick={handleNouvelEmprunt} className="btn btn-success">
            <FiBook /> Nouvel emprunt
          </button>
          <button onClick={handleNouvelleReservation} className="btn btn-warning">
            <FiClock /> Nouvelle réservation
          </button>
        </div>
      </div>

      <div className="membre-detail-content">
        <div className="membre-main-info">
          <div className="membre-avatar-large">
            {membre.nom.charAt(0)}{membre.prenom.charAt(0)}
          </div>

          <div className="membre-info-details">
            <h1>{membre.prenom} {membre.nom}</h1>
            <p className="membre-numero">#{membre.numero}</p>
            
            <div className="info-grid">
              <div className="info-item">
                <FiMail className="info-icon" />
                <div className="info-content">
                  <span className="info-label">Email</span>
                  <span className="info-value">{membre.email}</span>
                </div>
              </div>
              
              <div className="info-item">
                <FiPhone className="info-icon" />
                <div className="info-content">
                  <span className="info-label">Téléphone</span>
                  <span className="info-value">{membre.telephone || 'Non renseigné'}</span>
                </div>
              </div>
              
              <div className="info-item">
                <FiCalendar className="info-icon" />
                <div className="info-content">
                  <span className="info-label">Inscrit depuis</span>
                  <span className="info-value">
                    {new Date(membre.dateInscription).toLocaleDateString()}
                  </span>
                </div>
              </div>
              
              <div className="info-item">
                <FiUser className="info-icon" />
                <div className="info-content">
                  <span className="info-label">Statut</span>
                  <span className={`info-value status ${membre.actif ? 'active' : 'inactive'}`}>
                    {membre.actif ? 'Actif' : 'Inactif'}
                  </span>
                </div>
              </div>
            </div>

            {(membre.adresse || membre.ville || membre.codePostal) && (
              <div className="membre-adresse">
                <h3><FiMapPin /> Adresse</h3>
                <p>
                  {membre.adresse && `${membre.adresse}, `}
                  {membre.codePostal && `${membre.codePostal} `}
                  {membre.ville && membre.ville}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="membre-stats-section">
          <div className="stats-cards">
            <div className="stat-card">
              <div className="stat-icon">
                <FiBook />
              </div>
              <div className="stat-content">
                <span className="stat-value">{empruntsActifs.length}</span>
                <span className="stat-label">Emprunts actifs</span>
              </div>
            </div>
            
            <div className="stat-card">
              <div className="stat-icon">
                <FiClock />
              </div>
              <div className="stat-content">
                <span className="stat-value">{empruntsEnRetard.length}</span>
                <span className="stat-label">En retard</span>
              </div>
            </div>
            
            <div className="stat-card">
              <div className="stat-icon">
                <FiCheckCircle />
              </div>
              <div className="stat-content">
                <span className="stat-value">{empruntsRetournes.length}</span>
                <span className="stat-label">Emprunts retournés</span>
              </div>
            </div>
            
            <div className="stat-card">
              <div className="stat-icon">
                <FiClock />
              </div>
              <div className="stat-content">
                <span className="stat-value">{reservations.length}</span>
                <span className="stat-label">Réservations</span>
              </div>
            </div>
          </div>
        </div>

        {empruntsActifs.length > 0 && (
          <div className="emprunts-section">
            <h3>Emprunts en cours</h3>
            <div className="emprunts-list">
              {empruntsActifs.map((emprunt) => (
                <div key={emprunt.id} className="emprunt-item">
                  <div className="emprunt-info">
                    <Link to={`/livres/${emprunt.livre.id}`} className="livre-link">
                      <strong>{emprunt.livre.titre}</strong>
                    </Link>
                    <p>{emprunt.livre.auteur}</p>
                    <small>
                      Emprunté le {new Date(emprunt.dateEmprunt).toLocaleDateString()}
                    </small>
                  </div>
                  <div className="emprunt-dates">
                    <div className="date-info">
                      <span className="date-label">Retour prévu:</span>
                      <span className={`date-value ${
                        new Date(emprunt.dateRetourPrevue) < new Date() ? 'overdue' : ''
                      }`}>
                        {new Date(emprunt.dateRetourPrevue).toLocaleDateString()}
                      </span>
                    </div>
                    {new Date(emprunt.dateRetourPrevue) < new Date() && (
                      <div className="penalty-info">
                        <span className="penalty-label">Pénalité:</span>
                        <span className="penalty-value">
                          {Math.floor((new Date() - new Date(emprunt.dateRetourPrevue)) / (1000 * 60 * 60 * 24)) * 0.50}€
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="emprunt-actions">
                    <Link to={`/emprunts/${emprunt.id}`} className="btn btn-sm btn-info">
                      Détails
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {reservations.length > 0 && (
          <div className="reservations-section">
            <h3>Réservations</h3>
            <div className="reservations-list">
              {reservations.map((reservation) => (
                <div key={reservation.id} className="reservation-item">
                  <div className="reservation-info">
                    <Link to={`/livres/${reservation.livre.id}`} className="livre-link">
                      <strong>{reservation.livre.titre}</strong>
                    </Link>
                    <p>{reservation.livre.auteur}</p>
                    <small>
                      Réservé le {new Date(reservation.dateReservation).toLocaleDateString()}
                    </small>
                  </div>
                  <div className="reservation-status">
                    <span className={`status ${reservation.statut.toLowerCase()}`}>
                      {reservation.statut}
                    </span>
                    {reservation.position && (
                      <span className="position">Position #{reservation.position}</span>
                    )}
                  </div>
                  <div className="reservation-actions">
                    <Link to={`/reservations/${reservation.id}`} className="btn btn-sm btn-info">
                      Détails
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {empruntsRetournes.length > 0 && (
          <div className="historique-section">
            <h3>Historique des emprunts</h3>
            <div className="historique-list">
              {empruntsRetournes.slice(0, 10).map((emprunt) => (
                <div key={emprunt.id} className="historique-item">
                  <div className="historique-info">
                    <Link to={`/livres/${emprunt.livre.id}`} className="livre-link">
                      <strong>{emprunt.livre.titre}</strong>
                    </Link>
                    <p>{emprunt.livre.auteur}</p>
                  </div>
                  <div className="historique-dates">
                    <span>Du {new Date(emprunt.dateEmprunt).toLocaleDateString()}</span>
                    <span>au {new Date(emprunt.dateRetourEffective).toLocaleDateString()}</span>
                  </div>
                  <div className="historique-status">
                    <FiCheckCircle className="status-icon returned" />
                    <span>Retourné</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <ConfirmDialog
        isOpen={showDeleteDialog}
        title="Supprimer le membre"
        message="Êtes-vous sûr de vouloir supprimer ce membre ? Tous ses emprunts et réservations seront également supprimés."
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteDialog(false)}
        confirmText="Supprimer"
        cancelText="Annuler"
        variant="danger"
      />
    </div>
  );
};

export default MembreDetailPage;