import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { livreService } from '../../api/livreService';
import LivreList from '../../components/livre/LivreList';
import LivreFilters from '../../components/livre/LivreFilters';
import Pagination from '../../components/common/Pagination';
import Loader from '../../components/common/Loader';
import ErrorMessage from '../../components/common/ErrorMessage';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import { FiPlus, FiDownload, FiPrinter } from 'react-icons/fi';
import toast from 'react-hot-toast';
import './livresPage.css';

const LivresPage = () => {
  const [livres, setLivres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    search: '',
    categorie: '',
    disponible: '',
    sort: 'titre'
  });
  const [pagination, setPagination] = useState({
    page: 0,
    size: 10,
    totalPages: 0,
    totalElements: 0
  });
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [livreToDelete, setLivreToDelete] = useState(null);

  useEffect(() => {
    fetchLivres();
  }, [filters, pagination.page, pagination.size]);

  const fetchLivres = async () => {
    try {
      setLoading(true);
      const response = await livreService.getAllLivres(
        pagination.page,
        pagination.size,
        filters.sort
      );
      
      // Appliquer les filtres côté client (ou côté serveur selon l'API)
      let filteredLivres = response.data.content || response.data;
      
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        filteredLivres = filteredLivres.filter(livre => 
          livre.titre.toLowerCase().includes(searchLower) ||
          livre.auteur.toLowerCase().includes(searchLower) ||
          livre.isbn.toLowerCase().includes(searchLower)
        );
      }
      
      if (filters.categorie) {
        filteredLivres = filteredLivres.filter(livre => 
          livre.categorie === filters.categorie
        );
      }
      
      if (filters.disponible !== '') {
        const disponible = filters.disponible === 'true';
        filteredLivres = filteredLivres.filter(livre => 
          livre.disponible === disponible
        );
      }
      
      setLivres(filteredLivres);
      setPagination({
        ...pagination,
        totalElements: response.data.totalElements || filteredLivres.length,
        totalPages: response.data.totalPages || 1
      });
    } catch (err) {
      setError(err.message);
      toast.error('Erreur lors du chargement des livres');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setPagination({ ...pagination, page: 0 }); // Reset à la première page
  };

  const handlePageChange = (newPage, newSize = pagination.size) => {
    setPagination({
      ...pagination,
      page: newPage,
      size: newSize
    });
  };

  const handleDeleteClick = (livreId) => {
    setLivreToDelete(livreId);
    setShowDeleteDialog(true);
  };

  const handleDeleteConfirm = async () => {
    try {
      await livreService.deleteLivre(livreToDelete);
      toast.success('Livre supprimé avec succès');
      fetchLivres(); // Rafraîchir la liste
    } catch (err) {
      toast.error('Erreur lors de la suppression');
    } finally {
      setShowDeleteDialog(false);
      setLivreToDelete(null);
    }
  };

  const handleExportCSV = () => {
    // Logique d'export CSV
    const csvContent = [
      ['ISBN', 'Titre', 'Auteur', 'Catégorie', 'Disponible'],
      ...livres.map(livre => [
        livre.isbn,
        livre.titre,
        livre.auteur,
        livre.categorie,
        livre.disponible ? 'Oui' : 'Non'
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'livres.csv';
    a.click();
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading && livres.length === 0) {
    return <Loader text="Chargement des livres..." />;
  }

  return (
    <div className="livres-page">
      <div className="page-header">
        <div className="header-content">
          <h1>Gestion des Livres</h1>
          <p>{pagination.totalElements} livres trouvés</p>
        </div>
        
        <div className="header-actions">
          <Link to="/livres/nouveau" className="btn btn-primary">
            <FiPlus /> Ajouter un livre
          </Link>
          <button onClick={handleExportCSV} className="btn btn-secondary">
            <FiDownload /> Exporter CSV
          </button>
          <button onClick={handlePrint} className="btn btn-secondary">
            <FiPrinter /> Imprimer
          </button>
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
        <div className="filters-section">
          <LivreFilters 
            filters={filters}
            onFilterChange={handleFilterChange}
          />
        </div>

        <div className="livres-section">
          {loading ? (
            <Loader text="Chargement..." />
          ) : livres.length === 0 ? (
            <div className="empty-state">
              <h3>Aucun livre trouvé</h3>
              <p>Essayez de modifier vos filtres ou ajoutez un nouveau livre.</p>
              <Link to="/livres/nouveau" className="btn btn-primary">
                Ajouter le premier livre
              </Link>
            </div>
          ) : (
            <>
              <LivreList 
                livres={livres}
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
        title="Supprimer le livre"
        message="Êtes-vous sûr de vouloir supprimer ce livre ? Cette action est irréversible."
        onConfirm={handleDeleteConfirm}
        onCancel={() => setShowDeleteDialog(false)}
        confirmText="Supprimer"
        cancelText="Annuler"
        variant="danger"
      />
    </div>
  );
};

export default LivresPage;