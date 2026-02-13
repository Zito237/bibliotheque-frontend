import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { livreService } from '../../api/livreService';
import { empruntService } from '../../api/empruntService';
import { reservationService } from '../../api/reservationService';
import Loader from '../../components/common/Loader';
import ErrorMessage from '../../components/common/ErrorMessage';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import { 
  FiArrowLeft, 
  FiEdit, 
  FiTrash2, 
  FiBook, 
  FiUser, 
  FiCalendar,
  FiTag,
  FiCheckCircle,
  FiXCircle,
  FiClock,
  FiUsers
} from 'react-icons/fi';
import { useNotification } from '../../context/NotificationContext';

const LivreDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addNotification } = useNotification();
  const [livre, setLivre] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [empruntsActifs, setEmpruntsActifs] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  useEffect(() => {
    fetchLivreDetails();
  }, [id]);

  const fetchLivreDetails = async () => {
    try {
      setLoading(true);
      const livreResponse = await livreService.getLivreById(id);
      setLivre(livreResponse.data);

      // Récupérer les emprunts actifs pour ce livre
      try {
        const empruntsResponse = await empruntService.getEmpruntsEnCours();
        const empruntsDuLivre = empruntsResponse.data.filter(
          e => e.livre.id === parseInt(id)
        );
        setEmpruntsActifs(empruntsDuLivre);
      } catch (err) {
        console.error('Erreur lors du chargement des emprunts:', err);
      }

      // Récupérer les réservations pour ce livre
      try {
        const reservationsResponse = await reservationService.getReservationsByLivre(id);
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
      await livreService.deleteLivre(id);
      addNotification({
        title: 'Succès',
        message: 'Livre supprimé avec succès',
        type: 'success'
      });
      navigate('/livres');
    } catch (err) {
      addNotification({
        title: 'Erreur',
        message: 'Erreur lors de la suppression du livre',
        type: 'error'
      });
    }
  };

  const handleEmprunter = async () => {
    navigate(`/emprunts/nouveau?livre=${id}`);
  };

  const handleReserver = async () => {
    navigate(`/reservations/nouveau?livre=${id}`);
  };

  if (loading) return <Loader text="Chargement du livre..." />;
  if (error) return <ErrorMessage error={error} />;
  if (!livre) return <ErrorMessage error="Livre non trouvé" />;

  return (
    <div className="livre-detail-page">
      <div className="page-header">
        <button onClick={() => navigate('/livres')} className="btn btn-secondary">
          <FiArrowLeft /> Retour à la liste
        </button>
        <div className="header-actions">
          <Link to={`/livres/${id}/modifier`} className="btn btn-primary">
            <FiEdit /> Modifier
          </Link>
          <button onClick={() => setShowDeleteDialog(true)} className="btn btn-danger">
            <FiTrash2 /> Supprimer
          </button>
          {livre.disponible ? (
            <button onClick={handleEmprunter} className="btn btn-success">
              <FiBook /> Emprunter
            </button>
          ) : (
            <button onClick={handleReserver} className="btn btn-warning">
              <FiClock /> Réserver
            </button>
          )}
        </div>
      </div>

      <div className="livre-detail-content">
        <div className="livre-main-info">
          <div className="livre-cover-large">
            {livre.imageCouverture ? (
              <img 
                src={`${process.env.REACT_APP_API_URL}/uploads/${livre.imageCouverture}`}
                alt={livre.titre}
                className="cover-image-large"
              />
            ) : (
              <div className="cover-placeholder-large">
                <FiBook className="placeholder-icon-large" />
              </div>
            )}
            <div className="livre-status-badge">
              <span className={`status ${livre.disponible ? 'available' : 'borrowed'}`}>
                {livre.disponible ? 'Disponible' : 'Emprunté'}
              </span>
            </div>
          </div>

          <div className="livre-info-details">
            <h1>{livre.titre}</h1>
            <p className="livre-subtitle">par {livre.auteur}</p>
            
            <div className="info-grid">
              <div className="info-item">
                <FiTag className="info-icon" />
                <div className="info-content">
                  <span className="info-label">ISBN</span>
                  <span className="info-value">{livre.isbn}</span>
                </div>
              </div>
              
              <div className="info-item">
                <FiUser className="info-icon" />
                <div className="info-content">
                  <span className="info-label">Éditeur</span>
                  <span className="info-value">{livre.editeur}</span>
                </div>
              </div>
              
              <div className="info-item">
                <FiCalendar className="info-icon" />
                <div className="info-content">
                  <span className="info-label">Année</span>
                  <span className="info-value">{livre.anneePublication}</span>
                </div>
              </div>
              
              <div className="info-item">
                <FiTag className="info-icon" />
                <div className="info-content">
                  <span className="info-label">Catégorie</span>
                  <span className="info-value">{livre.categorie}</span>
                </div>
              </div>
            </div>

            {livre.description && (
              <div className="livre-description">
                <h3>Description</h3>
                <p>{livre.description}</p>
              </div>
            )}
          </div>
        </div>

        <div className="livre-stats-section">
          <div className="stats-cards">
            <div className="stat-card">
              <div className="stat-icon">
                <FiBook />
              </div>
              <div className="stat-content">
                <span className="stat-value">{livre.nombreExemplaires || 1}</span>
                <span className="stat-label">Exemplaires</span>
              </div>
            </div>
            
            <div className="stat-card">
              <div className="stat-icon">
                <FiUsers />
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
                    <strong>{emprunt.membre.prenom} {emprunt.membre.nom}</strong>
                    <p>Emprunté le {new Date(emprunt.dateEmprunt).toLocaleDateString()}</p>
                    <small>
                      Retour prévu: {new Date(emprunt.dateRetourPrevue).toLocaleDateString()}
                    </small>
                  </div>
                  <div className="emprunt-status">
                    {new Date(emprunt.dateRetourPrevue) < new Date() ? (
                      <span className="status overdue">En retard</span>
                    ) : (
                      <span className="status active">En cours</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {reservations.length > 0 && (
          <div className="reservations-section">
            <h3>Liste d'attente</h3>
            <div className="reservations-list">
              {reservations.map((reservation, index) => (
                <div key={reservation.id} className="reservation-item">
                  <div className="reservation-position">#{index + 1}</div>
                  <div className="reservation-info">
                    <strong>{reservation.membre.prenom} {reservation.membre.nom}</strong>
                    <p>Réservé le {new Date(reservation.dateReservation).toLocaleDateString()}</p>
                    <small>{reservation.membre.email}</small>
                  </div>
                  <div className="reservation-status">
                    <span className={`status ${reservation.statut.toLowerCase()}`}>
                      {reservation.statut}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <ConfirmDialog
        isOpen={showDeleteDialog}
        title="Supprimer le livre"
        message="Êtes-vous sûr de vouloir supprimer ce livre ? Cette action est irréversible."
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteDialog(false)}
        confirmText="Supprimer"
        cancelText="Annuler"
        variant="danger"
      />
    </div>
  );
};

export default LivreDetailPage;