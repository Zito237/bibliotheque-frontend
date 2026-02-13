import axiosInstance from './axios.config';

export const authService = {
  // Connexion
  login: async (email, password) => {
    try {
      const response = await axiosInstance.post('/auth/login', {
        email,
        password
      });
      
      if (response.data.access_token) {
        localStorage.setItem('access_token', response.data.access_token);
        localStorage.setItem('refresh_token', response.data.refresh_token);
        localStorage.setItem('user', JSON.stringify({
          id: response.data.id,
          email: response.data.email,
          role: response.data.role,
          nom: response.data.nom,
          prenom: response.data.prenom
        }));
      }
      
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Erreur de connexion' };
    }
  },

  // Inscription
  register: async (userData) => {
    try {
      const response = await axiosInstance.post('/auth/register', userData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: "Erreur lors de l'inscription" };
    }
  },

  // Déconnexion
  logout: async () => {
    try {
      await axiosInstance.post('/auth/logout');
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error);
    } finally {
      localStorage.clear();
      window.location.href = '/login';
    }
  },

  // Rafraîchir le token
  refreshToken: async (refreshToken) => {
    try {
      const response = await axiosInstance.post('/auth/refresh-token', {
        refreshToken
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Demande de réinitialisation de mot de passe
  forgotPassword: async (email) => {
    try {
      const response = await axiosInstance.post('/password/reset-request', { email });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Erreur lors de la demande' };
    }
  },

  // Réinitialisation de mot de passe
  resetPassword: async (token, newPassword, confirmPassword) => {
    try {
      const response = await axiosInstance.post('/password/reset', {
        token,
        newPassword,
        confirmPassword
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Erreur lors de la réinitialisation' };
    }
  },

  // Changement de mot de passe (utilisateur connecté)
  changePassword: async (oldPassword, newPassword, confirmPassword) => {
    try {
      const response = await axiosInstance.post('/password/change', {
        oldPassword,
        newPassword,
        confirmPassword
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Erreur lors du changement' };
    }
  },

  // Récupérer l'utilisateur courant
  getCurrentUser: async () => {
    try {
      const response = await axiosInstance.get('/auth/me');
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Vérifier si l'utilisateur est connecté
  isAuthenticated: () => {
    return !!localStorage.getItem('access_token');
  },

  // Récupérer le rôle de l'utilisateur
  getUserRole: () => {
    const user = JSON.parse(localStorage.getItem('user'));
    return user?.role || null;
  },

  // Récupérer les infos utilisateur
  getUser: () => {
    return JSON.parse(localStorage.getItem('user'));
  },

  // Vérifier si le token est expiré
  isTokenExpired: () => {
    const token = localStorage.getItem('access_token');
    if (!token) return true;
    
    try {
      const decoded = JSON.parse(atob(token.split('.')[1]));
      const exp = decoded.exp * 1000; // Convertir en millisecondes
      return Date.now() >= exp;
    } catch (e) {
      return true;
    }
  }
};