import axiosInstance from './axios.config';

export const statsService = {
  // Récupérer les statistiques du dashboard
  getDashboardStats: () => {
    return axiosInstance.get('/stats/dashboard');
  },

  // Récupérer les livres les plus empruntés
  getLivresPopulaires: (limit = 10) => {
    return axiosInstance.get('/stats/livres-populaires', {
      params: { limit }
    });
  },

  // Récupérer les membres les plus actifs
  getMembresActifs: (limit = 10) => {
    return axiosInstance.get('/stats/membres-actifs', {
      params: { limit }
    });
  },

  // Récupérer le taux d'occupation
  getTauxOccupation: () => {
    return axiosInstance.get('/stats/taux-occupation');
  },

  // Récupérer les statistiques mensuelles
  getMonthlyStats: (year) => {
    return axiosInstance.get('/stats/mensuel', {
      params: { year }
    });
  },

  // Récupérer les catégories populaires
  getCategoriesStats: () => {
    return axiosInstance.get('/stats/categories');
  },

  // Récupérer les statistiques de retards
  getRetardStats: () => {
    return axiosInstance.get('/stats/retards');
  }
};