import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Loader from './Loader';

const BibliothecaireRoute = ({ children }) => {
  const { isAuthenticated, isBibliothecaire, loading } = useAuth();

  if (loading) {
    return <Loader text="Chargement..." />;
  }

  if (!isAuthenticated()) {
    return <Navigate to="/login" />;
  }

  return isBibliothecaire() ? children : <Navigate to="/dashboard" />;
};

export default BibliothecaireRoute;