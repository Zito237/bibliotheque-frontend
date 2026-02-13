import React, { createContext, useState, useContext, useEffect } from 'react';
import { authService } from '../api/authService';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Vérifier si l'utilisateur est déjà connecté
    const loadUser = async () => {
      if (authService.isAuthenticated()) {
        try {
          const userData = authService.getUser();
          setUser(userData);
        } catch (error) {
          console.error('Erreur lors du chargement de l\'utilisateur', error);
          authService.logout();
        }
      }
      setLoading(false);
    };

    loadUser();
  }, []);

  const login = async (email, password) => {
    setError(null);
    try {
      const response = await authService.login(email, password);
      setUser({
        id: response.id,
        email: response.email,
        role: response.role,
        nom: response.nom,
        prenom: response.prenom
      });
      return response;
    } catch (error) {
      setError(error.message || 'Erreur de connexion');
      throw error;
    }
  };

  const register = async (userData) => {
    setError(null);
    try {
      const response = await authService.register(userData);
      return response;
    } catch (error) {
      setError(error.message || "Erreur lors de l'inscription");
      throw error;
    }
  };

  const logout = async () => {
    await authService.logout();
    setUser(null);
  };

  const forgotPassword = async (email) => {
    setError(null);
    try {
      const response = await authService.forgotPassword(email);
      return response;
    } catch (error) {
      setError(error.message || 'Erreur lors de la demande');
      throw error;
    }
  };

  const resetPassword = async (token, newPassword, confirmPassword) => {
    setError(null);
    try {
      const response = await authService.resetPassword(token, newPassword, confirmPassword);
      return response;
    } catch (error) {
      setError(error.message || 'Erreur lors de la réinitialisation');
      throw error;
    }
  };

  const changePassword = async (oldPassword, newPassword, confirmPassword) => {
    setError(null);
    try {
      const response = await authService.changePassword(oldPassword, newPassword, confirmPassword);
      return response;
    } catch (error) {
      setError(error.message || 'Erreur lors du changement');
      throw error;
    }
  };

  const value = {
    user,
    loading,
    error,
    login,
    register,
    logout,
    forgotPassword,
    resetPassword,
    changePassword,
    isAuthenticated: authService.isAuthenticated,
    isAdmin: () => user?.role === 'ADMIN',
    isBibliothecaire: () => user?.role === 'ADMIN' || user?.role === 'BIBLIOTHECAIRE',
    isMembre: () => user?.role === 'MEMBRE'
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};