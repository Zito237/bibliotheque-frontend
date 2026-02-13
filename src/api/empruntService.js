import axiosInstance from './axios.config';

export const empruntService = {
  // Récupérer tous les emprunts
  getAllEmprunts: (page = 0, size = 10) => {
    return axiosInstance.get('/emprunts', {
      params: { page, size }
    });
  },

  // Récupérer un emprunt par ID
  getEmpruntById: (id) => {
    return axiosInstance.get(`/emprunts/${id}`);
  },

  // Emprunter un livre
  emprunterLivre: (empruntData) => {
    return axiosInstance.post('/emprunts/emprunter', empruntData);
  },

  // Retourner un livre
  retournerLivre: (id, penalitePayee = false) => {
    return axiosInstance.post(`/emprunts/${id}/retourner`, { penalitePayee });
  },

  // Prolonger un emprunt
  prolongerEmprunt: (id) => {
    return axiosInstance.post(`/emprunts/${id}/prolonger`);
  },

  // Récupérer les emprunts en cours
  getEmpruntsEnCours: () => {
    return axiosInstance.get('/emprunts/en-cours');
  },

  // Récupérer les emprunts en retard
  getEmpruntsEnRetard: () => {
    return axiosInstance.get('/emprunts/en-retard');
  },

  // Vérifier les retards d'un membre
  checkRetards: (membreId) => {
    return axiosInstance.get(`/emprunts/membre/${membreId}/retards`);
  },

  // Calculer les statistiques d'emprunt
  getEmpruntStats: () => {
    return axiosInstance.get('/emprunts/stats');
  }
};