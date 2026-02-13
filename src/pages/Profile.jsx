import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import ChangePasswordForm from '../components/auth/ChangePasswordForm';
import { FiUser, FiMail, FiPhone, FiCalendar, FiLogOut } from 'react-icons/fi';
import './profile.css';

const ProfilePage = () => {
  const { user, logout } = useAuth();
  const [showChangePassword, setShowChangePassword] = useState(false);

  if (!user) {
    return null;
  }

  const getRoleLabel = (role) => {
    switch (role) {
      case 'ADMIN': return 'Administrateur';
      case 'BIBLIOTHECAIRE': return 'Bibliothécaire';
      case 'MEMBRE': return 'Membre';
      default: return role;
    }
  };

  return (
    <div className="profile-page">
      <div className="profile-header">
        <div className="profile-avatar">
          {user.prenom?.charAt(0)}{user.nom?.charAt(0)}
        </div>
        <div className="profile-title">
          <h1>{user.prenom} {user.nom}</h1>
          <p>{getRoleLabel(user.role)}</p>
        </div>
        <button onClick={logout} className="logout-btn">
          <FiLogOut /> Déconnexion
        </button>
      </div>

      <div className="profile-content">
        <div className="profile-section">
          <h2>Informations personnelles</h2>
          <div className="info-grid">
            <div className="info-item">
              <FiMail className="info-icon" />
              <div className="info-content">
                <span className="info-label">Email</span>
                <span className="info-value">{user.email}</span>
              </div>
            </div>

            {user.telephone && (
              <div className="info-item">
                <FiPhone className="info-icon" />
                <div className="info-content">
                  <span className="info-label">Téléphone</span>
                  <span className="info-value">{user.telephone}</span>
                </div>
              </div>
            )}

            <div className="info-item">
              <FiUser className="info-icon" />
              <div className="info-content">
                <span className="info-label">Rôle</span>
                <span className="info-value role-badge">{getRoleLabel(user.role)}</span>
              </div>
            </div>

            <div className="info-item">
              <FiCalendar className="info-icon" />
              <div className="info-content">
                <span className="info-label">Membre depuis</span>
                <span className="info-value">Date d'inscription</span>
              </div>
            </div>
          </div>
        </div>

        <div className="profile-section">
          <div className="section-header">
            <h2>Sécurité</h2>
            <button 
              onClick={() => setShowChangePassword(!showChangePassword)}
              className="btn btn-primary"
            >
              {showChangePassword ? 'Masquer' : 'Changer le mot de passe'}
            </button>
          </div>

          {showChangePassword && (
            <div className="change-password-container">
              <ChangePasswordForm onSuccess={() => setShowChangePassword(false)} />
            </div>
          )}
        </div>

        <div className="profile-section">
          <h2>Statistiques personnelles</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <span className="stat-value">0</span>
              <span className="stat-label">Emprunts en cours</span>
            </div>
            <div className="stat-card">
              <span className="stat-value">0</span>
              <span className="stat-label">Livres empruntés</span>
            </div>
            <div className="stat-card">
              <span className="stat-value">0</span>
              <span className="stat-label">Réservations</span>
            </div>
            <div className="stat-card">
              <span className="stat-value">0€</span>
              <span className="stat-label">Pénalités</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;