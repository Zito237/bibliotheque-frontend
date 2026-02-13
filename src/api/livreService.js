import axiosInstance from './axios.config';

export const livreService = {
  // Récupérer tous les livres
  getAllLivres: (page = 0, size = 10, sort = 'titre') => {
    return axiosInstance.get('/livres', {
      params: { page, size, sort }
    });
  },

  // Rechercher des livres
  searchLivres: (searchTerm, category, disponible) => {
    return axiosInstance.get('/livres/search', {
      params: { 
        q: searchTerm,
        categorie: category,
        disponible: disponible
      }
    });
  },

  // Récupérer un livre par ID
  getLivreById: (id) => {
    return axiosInstance.get(`/livres/${id}`);
  },

  // Créer un livre
  createLivre: (livreData) => {
    return axiosInstance.post('/livres', livreData);
  },

  // Mettre à jour un livre
  updateLivre: (id, livreData) => {
    return axiosInstance.put(`/livres/${id}`, livreData);
  },

  // Supprimer un livre
  deleteLivre: (id) => {
    return axiosInstance.delete(`/livres/${id}`);
  },

  // Uploader une couverture
  uploadCover: (id, file) => {
    const formData = new FormData();
    formData.append('file', file);
    return axiosInstance.post(`/livres/${id}/cover`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },

  // Vérifier la disponibilité
  checkAvailability: (id) => {
    return axiosInstance.get(`/livres/${id}/disponible`);
  },

  // Récupérer les livres populaires
  getPopularBooks: () => {
    return axiosInstance.get('/stats/livres-populaires');
  }
};