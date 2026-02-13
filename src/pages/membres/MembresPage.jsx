import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { membreService } from '../../api/membreService';
import MembreList from '../../components/membre/MembreList';
import Pagination from '../../components/common/Pagination';
import Loader from '../../components/common/Loader';
import ErrorMessage from '../../components/common/ErrorMessage';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import { FiPlus, FiDownload, FiUserCheck, FiSearch } from 'react-icons/fi';
import toast from 'react-hot-toast';
import './membresPage.css';

const MembresPage = () => {
  const [membres, setMembres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [pagination, setPagination] = useState({
    page: 0,
    size: 10,
    totalPages: 0,
    totalElements: 0
  });
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [membreToDelete, setMembreToDelete] = useState(null);
  const [filters, setFilters] = useState({
    actif: '',
    tri: 'dateInscription_desc'
  });

  useEffect(() => {
    fetchMembres();
  }, [pagination.page, pagination.size, filters]);

  const fetchMembres = async () => {
    try {
      setLoading(true);
      const response = await membreService.getAllMembres(
        pagination.page,
        pagination.size
      );
      
      let filteredMembres = response.data.content || response.data;
      
      // Filtrer par recherche
      if (searchTerm) {
        const term = searchTerm.toLowerCase();
        filteredMembres = filteredMembres.filter(membre =>
          membre.nom.toLowerCase().includes(term) ||
          membre.prenom.toLowerCase().includes(term) ||
          membre.email.toLowerCase().includes(term) ||
          membre.numero.toLowerCase().includes(term)
        );
      }
      
      // Filtrer par statut actif
      if (filters.actif === 'actif') {
        // Logique pour membres actifs (avec emprunts en cours)
        // À implémenter selon votre API
      } else if (filters.actif === 'inactif') {
        // Logique pour membres inactifs
      }
      
      // Trier
      filteredMembres.sort((a, b) => {
        const [field, order] = filters.tri.split('_');
        const multiplier = order === 'desc' ? -1 : 1;
        
        if (field === 'dateInscription') {
          return (new Date(a[field]) - new Date(b[field])) * multiplier;
        }
        
        return (a[field] || '').localeCompare(b[field] || '') * multiplier;
      });
      
      setMembres(filteredMembres);
      setPagination({
        ...pagination,
        totalElements: response.data.totalElements || filteredMembres.length,
        totalPages: response.data.totalPages || 1
      });
    } catch (err) {
      setError(err.message);
      toast.error('Erreur lors du chargement des membres');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setPagination({ ...pagination, page: 0 });
    fetchMembres();
  };

  const handlePageChange = (newPage, newSize = pagination.size) => {
    setPagination({
      ...pagination,
      page: newPage,
      size: newSize
    });
  };

  const handleDeleteClick = (membreId) => {
    setMembreToDelete(membreId);
    setShowDeleteDialog(true);
  };

  const handleDeleteConfirm = async () => {
    try {
      await membreService.deleteMembre(membreToDelete);
      toast.success('Membre supprimé avec succès');
      fetchMembres();
    } catch (err) {
      toast.error('Erreur lors de la suppression');
    } finally {
      setShowDeleteDialog(false);
      setMembreToDelete(null);
    }
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setPagination({ ...pagination, page: 0 });
  };

  const handleExportCSV = () => {
    const csvContent = [
      ['Numéro', 'Nom', 'Prénom', 'Email', 'Téléphone', 'Date d\'inscription', 'Statut'],
      ...membres.map(membre => [
        membre.numero,
        membre.nom,
        membre.prenom,
        membre.email,
        membre.telephone,
        new Date(membre.dateInscription).toLocaleDateString(),
        membre.actif ? 'Actif' : 'Inactif'
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'membres.csv';
    a.click();
  };

  const stats = {
    total: membres.length,
    actifs: membres.filter(m => m.actif).length,
    avecRetards: membres.filter(m => m.retards > 0).length,
    nouveauxCeMois: membres.filter(m => {
      const inscription = new Date(m.dateInscription);
      const now = new Date();
      return inscription.getMonth() === now.getMonth() && 
             inscription.getFullYear() === now.getFullYear();
    }).length
  };

  return (
    <div className="membres-page">
      <div className="page-header">
        <div className="header-content">
          <h1>Gestion des Membres</h1>
          <p>{pagination.totalElements} membres trouvés</p>
        </div>
        
        <div className="header-actions">
          <Link to="/membres/nouveau" className="btn btn-primary">
            <FiPlus /> Ajouter un membre
          </Link>
          <button onClick={handleExportCSV} className="btn btn-secondary">
            <FiDownload /> Exporter CSV
          </button>
        </div>
      </div>

      {/* Stats rapides */}
      <div className="quick-stats">
        <div className="stat-card">
          <FiUserCheck className="stat-icon" />
          <div className="stat-content">
            <span className="stat-value">{stats.total}</span>
            <span className="stat-label">Total membres</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-content">
            <span className="stat-value">{stats.actifs}</span>
            <span className="stat-label">Membres actifs</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-content">
            <span className="stat-value">{stats.avecRetards}</span>
            <span className="stat-label">Avec retards</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-content">
            <span className="stat-value">{stats.nouveauxCeMois}</span>
            <span className="stat-label">Nouveaux ce mois</span>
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
        {/* Barre de recherche et filtres */}
        <div className="search-filters">
          <form onSubmit={handleSearch} className="search-form">
            <div className="search-input-group">
              <FiSearch className="search-icon" />
              <input
                type="text"
                placeholder="Rechercher un membre..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
              <button type="submit" className="btn btn-primary">
                Rechercher
              </button>
            </div>
          </form>
          
          <div className="filter-controls">
            <select 
              value={filters.actif}
              onChange={(e) => handleFilterChange({...filters, actif: e.target.value})}
              className="filter-select"
            >
              <option value="">Tous les membres</option>
              <option value="actif">Membres actifs</option>
              <option value="inactif">Membres inactifs</option>
            </select>
            
            <select 
              value={filters.tri}
              onChange={(e) => handleFilterChange({...filters, tri: e.target.value})}
              className="filter-select"
            >
              <option value="dateInscription_desc">Plus récents</option>
              <option value="dateInscription_asc">Plus anciens</option>
              <option value="nom_asc">Nom (A-Z)</option>
              <option value="nom_desc">Nom (Z-A)</option>
            </select>
          </div>
        </div>

        {/* Liste des membres */}
        <div className="membres-section">
          {loading ? (
            <Loader text="Chargement des membres..." />
          ) : membres.length === 0 ? (
            <div className="empty-state">
              <h3>Aucun membre trouvé</h3>
              <p>Essayez de modifier vos filtres ou ajoutez un nouveau membre.</p>
              <Link to="/membres/nouveau" className="btn btn-primary">
                Ajouter le premier membre
              </Link>
            </div>
          ) : (
            <>
              <MembreList 
                membres={membres}
                onDelete={handleDeleteClick}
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

      <ConfirmDialog
        isOpen={showDeleteDialog}
        title="Supprimer le membre"
        message="Êtes-vous sûr de vouloir supprimer ce membre ? Tous ses emprunts et réservations seront également supprimés."
        onConfirm={handleDeleteConfirm}
        onCancel={() => setShowDeleteDialog(false)}
        confirmText="Supprimer"
        cancelText="Annuler"
        variant="danger"
      />
    </div>
  );
};

export default MembresPage;