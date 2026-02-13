import axiosInstance from './axios.config';

export const reservationService = {
  // Récupérer toutes les réservations
  getAllReservations: (page = 0, size = 10) => {
    return axiosInstance.get('/reservations', {
      params: { page, size }
    });
  },

  // Récupérer une réservation par ID
  getReservationById: (id) => {
    return axiosInstance.get(`/reservations/${id}`);
  },

  // Créer une réservation
  createReservation: (reservationData) => {
    return axiosInstance.post('/reservations', reservationData);
  },

  // Annuler une réservation
  cancelReservation: (id) => {
    return axiosInstance.delete(`/reservations/${id}`);
  },

  // Récupérer les réservations d'un livre
  getReservationsByLivre: (livreId) => {
    return axiosInstance.get(`/reservations/livre/${livreId}`);
  },

  // Récupérer les réservations d'un membre
  getReservationsByMembre: (membreId) => {
    return axiosInstance.get(`/reservations/membre/${membreId}`);
  },

  // Notifier la disponibilité
  notifyAvailability: (livreId) => {
    return axiosInstance.post(`/reservations/${livreId}/notifier`);
  },

  // Vérifier si un livre est réservable
  canReserver: (livreId, membreId) => {
    return axiosInstance.get(`/reservations/can-reserver`, {
      params: { livreId, membreId }
    });
  }
};