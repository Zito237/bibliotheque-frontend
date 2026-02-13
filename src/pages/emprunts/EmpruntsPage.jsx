import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { empruntService } from '../../api/empruntService';
import EmpruntList from '../../components/emprunt/EmpruntList';
import Pagination from '../../components/common/Pagination';
import Loader from '../../components/common/Loader';
import ErrorMessage from '../../components/common/ErrorMessage';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import { 
  FiPlus, 
  FiCalendar, 
  FiClock, 
  FiAlertTriangle,
  FiCheckCircle,
  FiRefreshCw 
} from 'react-icons/fi';
import toast from 'react-hot-toast';
import './empruntsPage.css';

const EmpruntsPage = () => {
  const [emprunts, setEmprunts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    page: 0,
    size: 10,
    totalPages: 0,
    totalElements: 0
  });
  const [filters, setFilters] = useState({
    statut: 'tous', // 'tous', 'actifs', 'retournes', 'en-retard'
    tri: 'dateEmprunt_desc'
  });
  const [showReturnDialog, setShowReturnDialog] = useState(false);
  const [empruntToReturn, setEmpruntToReturn] = useState(null);
  const [showExtendDialog, setShowExtendDialog] = useState(false);
  const [empruntToExtend, setEmpruntToExtend] = useState(null);

  useEffect(() => {
    fetchEmprunts();
  }, [pagination.page, pagination.size, filters]);

  const fetchEmprunts = async () => {
    try {
      setLoading(true);
      let response;
      
      if (filters.statut === 'en-retard') {
        response = await empruntService.getEmpruntsEnRetard();
      } else if (filters.statut === 'actifs') {
        response = await empruntService.getEmpruntsEnCours();
      } else {
        response = await empruntService.getAllEmprunts(
          pagination.page,
          pagination.size
        );
      }
      
      let empruntsData = response.data.content || response.data;
      
      // Trier les emprunts
      empruntsData.sort((a, b) => {
        const [field, order] = filters.tri.split('_');
        const multiplier = order === 'desc' ? -1 : 1;
        
        if (field === 'dateEmprunt' || field === 'dateRetourPrevue') {
          return (new Date(a[field]) - new Date(b[field])) * multiplier;
        }
        
        return (a[field] || '').localeCompare(b[field] || '') * multiplier;
      });
      
      // Filtrer par statut
      if (filters.statut === 'retournes') {
        empruntsData = empruntsData.filter(e => e.statut === 'RETOURNE');
      }
      
      setEmprunts(empruntsData);
      setPagination({
        ...pagination,
        totalElements: response.data.totalElements || empruntsData.length,
        totalPages: response.data.totalPages || 1
      });
    } catch (err) {
      setError(err.message);
      toast.error('Erreur lors du chargement des emprunts');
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

  const handleReturnClick = (empruntId) => {
    setEmpruntToReturn(empruntId);
    setShowReturnDialog(true);
  };

  const handleReturnConfirm = async () => {
    try {
      await empruntService.retournerLivre(empruntToReturn);
      toast.success('Livre retourné avec succès');
      fetchEmprunts();
    } catch (err) {
      toast.error('Erreur lors du retour');
    } finally {
      setShowReturnDialog(false);
      setEmpruntToReturn(null);
    }
  };

  const handleExtendClick = (empruntId) => {
    setEmpruntToExtend(empruntId);
    setShowExtendDialog(true);
  };

  const handleExtendConfirm = async () => {
    try {
      await empruntService.prolongerEmprunt(empruntToExtend);
      toast.success('Emprunt prolongé avec succès');
      fetchEmprunts();
    } catch (err) {
      toast.error('Erreur lors de la prolongation');
    } finally {
      setShowExtendDialog(false);
      setEmpruntToExtend(null);
    }
  };

  const stats = {
    total: emprunts.length,
    actifs: emprunts.filter(e => e.statut === 'EN_COURS').length,
    enRetard: emprunts.filter(e => {
      if (e.statut === 'EN_COURS' && e.dateRetourPrevue) {
        return new Date(e.dateRetourPrevue) < new Date();
      }
      return false;
    }).length,
    retournes: emprunts.filter(e => e.statut === 'RETOURNE').length
  };

  return (
    <div className="emprunts-page">
      <div className="page-header">
        <div className="header-content">
          <h1>Gestion des Emprunts</h1>
          <p>{pagination.totalElements} emprunts trouvés</p>
        </div>
        
        <div className="header-actions">
          <Link to="/emprunts/nouveau" className="btn btn-primary">
            <FiPlus /> Nouvel emprunt
          </Link>
          <Link to="/emprunts/en-retard" className="btn btn-danger">
            <FiAlertTriangle /> Voir les retards
          </Link>
        </div>
      </div>

      {/* Stats rapides */}
      <div className="quick-stats">
        <div className="stat-card">
          <FiCalendar className="stat-icon" />
          <div className="stat-content">
            <span className="stat-value">{stats.total}</span>
            <span className="stat-label">Total emprunts</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-content">
            <span className="stat-value">{stats.actifs}</span>
            <span className="stat-label">Emprunts actifs</span>
          </div>
        </div>
        <div className="stat-card warning">
          <div className="stat-content">
            <span className="stat-value">{stats.enRetard}</span>
            <span className="stat-label">En retard</span>
          </div>
        </div>
        <div className="stat-card success">
          <div className="stat-content">
            <span className="stat-value">{stats.retournes}</span>
            <span className="stat-label">Retournés</span>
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
        <div className="emprunt-filters">
          <div className="filter-tabs">
            <button
              className={`filter-tab ${filters.statut === 'tous' ? 'active' : ''}`}
              onClick={() => handleFilterChange({...filters, statut: 'tous'})}
            >
              Tous les emprunts
            </button>
            <button
              className={`filter-tab ${filters.statut === 'actifs' ? 'active' : ''}`}
              onClick={() => handleFilterChange({...filters, statut: 'actifs'})}
            >
              <FiClock /> Emprunts actifs
            </button>
            <button
              className={`filter-tab ${filters.statut === 'en-retard' ? 'active' : ''}`}
              onClick={() => handleFilterChange({...filters, statut: 'en-retard'})}
            >
              <FiAlertTriangle /> En retard
            </button>
            <button
              className={`filter-tab ${filters.statut === 'retournes' ? 'active' : ''}`}
              onClick={() => handleFilterChange({...filters, statut: 'retournes'})}
            >
              <FiCheckCircle /> Retournés
            </button>
          </div>
          
          <div className="filter-controls">
            <select 
              value={filters.tri}
              onChange={(e) => handleFilterChange({...filters, tri: e.target.value})}
              className="filter-select"
            >
              <option value="dateEmprunt_desc">Plus récents</option>
              <option value="dateEmprunt_asc">Plus anciens</option>
              <option value="dateRetourPrevue_asc">Échéance proche</option>
              <option value="dateRetourPrevue_desc">Échéance lointaine</option>
            </select>
          </div>
        </div>

        {/* Liste des emprunts */}
        <div className="emprunts-section">
          {loading ? (
            <Loader text="Chargement des emprunts..." />
          ) : emprunts.length === 0 ? (
            <div className="empty-state">
              <h3>Aucun emprunt trouvé</h3>
              <p>Essayez de modifier vos filtres ou créez un nouvel emprunt.</p>
              <Link to="/emprunts/nouveau" className="btn btn-primary">
                Créer un emprunt
              </Link>
            </div>
          ) : (
            <>
              <EmpruntList 
                emprunts={emprunts}
                onReturn={handleReturnClick}
                onExtend={handleExtendClick}
              />
              
              {filters.statut === 'tous' && (
                <Pagination
                  currentPage={pagination.page}
                  totalPages={pagination.totalPages}
                  totalItems={pagination.totalElements}
                  itemsPerPage={pagination.size}
                  onPageChange={handlePageChange}
                />
              )}
            </>
          )}
        </div>
      </div>

      {/* Dialogues de confirmation */}
      <ConfirmDialog
        isOpen={showReturnDialog}
        title="Retourner le livre"
        message="Confirmez-vous le retour de ce livre ?"
        onConfirm={handleReturnConfirm}
        onCancel={() => setShowReturnDialog(false)}
        confirmText="Confirmer le retour"
        cancelText="Annuler"
        variant="success"
      />
      
      <ConfirmDialog
        isOpen={showExtendDialog}
        title="Prolonger l'emprunt"
        message="Confirmez-vous la prolongation de cet emprunt de 14 jours supplémentaires ?"
        onConfirm={handleExtendConfirm}
        onCancel={() => setShowExtendDialog(false)}
        confirmText="Prolonger"
        cancelText="Annuler"
        variant="warning"
      />
    </div>
  );
};

export default EmpruntsPage;