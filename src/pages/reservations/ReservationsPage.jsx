import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { reservationService } from '../../api/reservationService';
import ReservationList from '../../components/reservation/ReservationList';
import Pagination from '../../components/common/Pagination';
import Loader from '../../components/common/Loader';
import ErrorMessage from '../../components/common/ErrorMessage';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import { 
  FiPlus, 
  FiClock, 
  FiBell,
  FiCheckCircle,
  FiXCircle
} from 'react-icons/fi';
import { useNotification } from '../../context/NotificationContext';

const ReservationsPage = () => {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    page: 0,
    size: 10,
    totalPages: 0,
    totalElements: 0
  });
  const [filters, setFilters] = useState({
    statut: 'toutes',
    tri: 'dateReservation_desc'
  });
  const [showCancelDialog, setShowCancelDialog] = useState(false);
  const [reservationToCancel, setReservationToCancel] = useState(null);
  const [showNotifyDialog, setShowNotifyDialog] = useState(false);
  const [reservationToNotify, setReservationToNotify] = useState(null);
  const { addNotification } = useNotification();

  useEffect(() => {
    fetchReservations();
  }, [pagination.page, pagination.size, filters]);

  const fetchReservations = async () => {
    try {
      setLoading(true);
      const response = await reservationService.getAllReservations(
        pagination.page,
        pagination.size
      );
      
      let reservationsData = response.data.content || response.data;
      
      // Trier les réservations
      reservationsData.sort((a, b) => {
        const [field, order] = filters.tri.split('_');
        const multiplier = order === 'desc' ? -1 : 1;
        
        if (field === 'dateReservation') {
          return (new Date(a[field]) - new Date(b[field])) * multiplier;
        }
        
        return (a[field] || '').localeCompare(b[field] || '') * multiplier;
      });
      
      // Filtrer par statut
      if (filters.statut === 'actives') {
        reservationsData = reservationsData.filter(r => r.statut === 'ACTIVE');
      } else if (filters.statut === 'terminees') {
        reservationsData = reservationsData.filter(r => r.statut === 'TERMINEE');
      } else if (filters.statut === 'annulees') {
        reservationsData = reservationsData.filter(r => r.statut === 'ANNULEE');
      }
      
      setReservations(reservationsData);
      setPagination({
        ...pagination,
        totalElements: response.data.totalElements || reservationsData.length,
        totalPages: response.data.totalPages || 1
      });
    } catch (err) {
      setError(err.message);
      addNotification({
        title: 'Erreur',
        message: 'Erreur lors du chargement des réservations',
        type: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (newPage, newSize = pagination.size) => {
    setPagination({
      ...pagination,
      page: newPage,
      size: newSize
    });
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setPagination({ ...pagination, page: 0 });
  };

  const handleCancelClick = (reservationId) => {
    setReservationToCancel(reservationId);
    setShowCancelDialog(true);
  };

  const handleCancelConfirm = async () => {
    try {
      await reservationService.cancelReservation(reservationToCancel);
      addNotification({
        title: 'Succès',
        message: 'Réservation annulée avec succès',
        type: 'success'
      });
      fetchReservations();
    } catch (err) {
      addNotification({
        title: 'Erreur',
        message: 'Erreur lors de l\'annulation',
        type: 'error'
      });
    } finally {
      setShowCancelDialog(false);
      setReservationToCancel(null);
    }
  };

  const handleNotifyClick = (reservationId) => {
    setReservationToNotify(reservationId);
    setShowNotifyDialog(true);
  };

  const handleNotifyConfirm = async () => {
    try {
      await reservationService.notifyAvailability(reservationToNotify);
      addNotification({
        title: 'Succès',
        message: 'Notification envoyée avec succès',
        type: 'success'
      });
      fetchReservations();
    } catch (err) {
      addNotification({
        title: 'Erreur',
        message: 'Erreur lors de l\'envoi de la notification',
        type: 'error'
      });
    } finally {
      setShowNotifyDialog(false);
      setReservationToNotify(null);
    }
  };

  const stats = {
    total: reservations.length,
    actives: reservations.filter(r => r.statut === 'ACTIVE').length,
    enAttente: reservations.filter(r => r.statut === 'EN_ATTENTE').length,
    terminees: reservations.filter(r => r.statut === 'TERMINEE').length
  };

  return (
    <div className="reservations-page">
      <div className="page-header">
        <div className="header-content">
          <h1>Gestion des Réservations</h1>
          <p>{pagination.totalElements} réservations trouvées</p>
        </div>
        
        <div className="header-actions">
          <Link to="/reservations/nouveau" className="btn btn-primary">
            <FiPlus /> Nouvelle réservation
          </Link>
        </div>
      </div>

      {/* Stats rapides */}
      <div className="quick-stats">
        <div className="stat-card">
          <FiClock className="stat-icon" />
          <div className="stat-content">
            <span className="stat-value">{stats.total}</span>
            <span className="stat-label">Total réservations</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-content">
            <span className="stat-value">{stats.actives}</span>
            <span className="stat-label">Réservations actives</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-content">
            <span className="stat-value">{stats.enAttente}</span>
            <span className="stat-label">En attente</span>
          </div>
        </div>
        <div className="stat-card success">
          <div className="stat-content">
            <span className="stat-value">{stats.terminees}</span>
            <span className="stat-label">Terminées</span>
          </div>
        </div>
      </div>

      {error && (
        <ErrorMessage 
          error={error} 
          onClose={() => setError(null)}
          dismissible
        />
      )}

      <div className="page-content">
        {/* Filtres */}
        <div className="reservation-filters">
          <div className="filter-tabs">
            <button
              className={`filter-tab ${filters.statut === 'toutes' ? 'active' : ''}`}
              onClick={() => handleFilterChange({...filters, statut: 'toutes'})}
            >
              Toutes les réservations
            </button>
            <button
              className={`filter-tab ${filters.statut === 'actives' ? 'active' : ''}`}
              onClick={() => handleFilterChange({...filters, statut: 'actives'})}
            >
              <FiClock /> Réservations actives
            </button>
            <button
              className={`filter-tab ${filters.statut === 'terminees' ? 'active' : ''}`}
              onClick={() => handleFilterChange({...filters, statut: 'terminees'})}
            >
              <FiCheckCircle /> Terminées
            </button>
            <button
              className={`filter-tab ${filters.statut === 'annulees' ? 'active' : ''}`}
              onClick={() => handleFilterChange({...filters, statut: 'annulees'})}
            >
              <FiXCircle /> Annulées
            </button>
          </div>
          
          <div className="filter-controls">
            <select 
              value={filters.tri}
              onChange={(e) => handleFilterChange({...filters, tri: e.target.value})}
              className="filter-select"
            >
              <option value="dateReservation_desc">Plus récentes</option>
              <option value="dateReservation_asc">Plus anciennes</option>
              <option value="priorite_desc">Priorité haute</option>
              <option value="priorite_asc">Priorité basse</option>
            </select>
          </div>
        </div>

        {/* Liste des réservations */}
        <div className="reservations-section">
          {loading ? (
            <Loader text="Chargement des réservations..." />
          ) : reservations.length === 0 ? (
            <div className="empty-state">
              <h3>Aucune réservation trouvée</h3>
              <p>Essayez de modifier vos filtres ou créez une nouvelle réservation.</p>
              <Link to="/reservations/nouveau" className="btn btn-primary">
                Créer une réservation
              </Link>
            </div>
          ) : (
            <>
              <ReservationList 
                reservations={reservations}
                onCancel={handleCancelClick}
                onNotify={handleNotifyClick}
              />
              
              <Pagination
                currentPage={pagination.page}
                totalPages={pagination.totalPages}
                totalItems={pagination.totalElements}
                itemsPerPage={pagination.size}
                onPageChange={handlePageChange}
              />
            </>
          )}
        </div>
      </div>

      {/* Dialogues de confirmation */}
      <ConfirmDialog
        isOpen={showCancelDialog}
        title="Annuler la réservation"
        message="Confirmez-vous l'annulation de cette réservation ?"
        onConfirm={handleCancelConfirm}
        onCancel={() => setShowCancelDialog(false)}
        confirmText="Confirmer l'annulation"
        cancelText="Annuler"
        variant="danger"
      />
      
      <ConfirmDialog
        isOpen={showNotifyDialog}
        title="Notifier la disponibilité"
        message="Envoyer une notification au membre pour l'informer de la disponibilité du livre ?"
        onConfirm={handleNotifyConfirm}
        onCancel={() => setShowNotifyDialog(false)}
        confirmText="Envoyer notification"
        cancelText="Annuler"
        variant="info"
      />
    </div>
  );
};

export default ReservationsPage;