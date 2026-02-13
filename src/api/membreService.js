import axiosInstance from './axios.config';

export const membreService = {
  // Récupérer tous les membres
  getAllMembres: (page = 0, size = 10) => {
    return axiosInstance.get('/membres', {
      params: { page, size }
    });
  },

  // Récupérer un membre par ID
  getMembreById: (id) => {
    return axiosInstance.get(`/membres/${id}`);
  },

  // Créer un membre
  createMembre: (membreData) => {
    return axiosInstance.post('/membres', membreData);
  },

  // Mettre à jour un membre
  updateMembre: (id, membreData) => {
    return axiosInstance.put(`/membres/${id}`, membreData);
  },

  // Supprimer un membre
  deleteMembre: (id) => {
    return axiosInstance.delete(`/membres/${id}`);
  },

  // Récupérer l'historique des emprunts
  getEmpruntsHistory: (id) => {
    return axiosInstance.get(`/membres/${id}/emprunts`);
  },

  // Récupérer les emprunts en cours
  getCurrentEmprunts: (id) => {
    return axiosInstance.get(`/membres/${id}/emprunts/en-cours`);
  },

  // Vérifier si un membre peut emprunter
  canEmprunter: (id) => {
    return axiosInstance.get(`/membres/${id}/can-emprunter`);
  },

  // Calculer les pénalités
  calculatePenalties: (id) => {
    return axiosInstance.get(`/membres/${id}/penalites`);
  }
};