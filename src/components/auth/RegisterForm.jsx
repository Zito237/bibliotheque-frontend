import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FiUser, FiMail, FiLock, FiPhone, FiCheckCircle } from 'react-icons/fi';
import './auth.css';

const RegisterForm = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    nom: '',
    prenom: '',
    telephone: '',
    accepterConditions: false
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({
      ...formData,
      [e.target.name]: value
    });
  };

  const validateForm = () => {
    if (formData.password !== formData.confirmPassword) {
      setError('Les mots de passe ne correspondent pas');
      return false;
    }

    if (formData.password.length < 8) {
      setError('Le mot de passe doit contenir au moins 8 caractères');
      return false;
    }

    if (!formData.accepterConditions) {
      setError('Vous devez accepter les conditions d\'utilisation');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!validateForm()) return;

    setLoading(true);

    try {
      const response = await register({
        email: formData.email,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
        nom: formData.nom,
        prenom: formData.prenom,
        telephone: formData.telephone,
        accepterConditions: formData.accepterConditions
      });

      setSuccess('Inscription réussie ! Redirection vers la connexion...');
      
      setTimeout(() => {
        navigate('/login');
      }, 3000);
    } catch (err) {
      setError(err.message || "Erreur lors de l'inscription");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-form-container">
      <div className="auth-form-header">
        <h2>Inscription</h2>
        <p>Créez votre compte pour accéder à la bibliothèque</p>
      </div>

      {error && (
        <div className="auth-error">
          {error}
        </div>
      )}

      {success && (
        <div className="auth-success">
          <FiCheckCircle /> {success}
        </div>
      )}

      <form onSubmit={handleSubmit} className="auth-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="nom">
              <FiUser className="input-icon" />
              Nom
            </label>
            <input
              type="text"
              id="nom"
              name="nom"
              value={formData.nom}
              onChange={handleChange}
              placeholder="Dupont"
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="prenom">
              <FiUser className="input-icon" />
              Prénom
            </label>
            <input
              type="text"
              id="prenom"
              name="prenom"
              value={formData.prenom}
              onChange={handleChange}
              placeholder="Jean"
              required
              disabled={loading}
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="email">
            <FiMail className="input-icon" />
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="jean.dupont@email.com"
            required
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="telephone">
            <FiPhone className="input-icon" />
            Téléphone (optionnel)
          </label>
          <input
            type="tel"
            id="telephone"
            name="telephone"
            value={formData.telephone}
            onChange={handleChange}
            placeholder="06 12 34 56 78"
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">
            <FiLock className="input-icon" />
            Mot de passe
          </label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="••••••••"
            required
            disabled={loading}
          />
          <small>Minimum 8 caractères</small>
        </div>

        <div className="form-group">
          <label htmlFor="confirmPassword">
            <FiLock className="input-icon" />
            Confirmer le mot de passe
          </label>
          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="••••••••"
            required
            disabled={loading}
          />
        </div>

        <div className="form-group checkbox">
          <label className="checkbox-label">
            <input
              type="checkbox"
              name="accepterConditions"
              checked={formData.accepterConditions}
              onChange={handleChange}
              disabled={loading}
            />
            <span>
              J'accepte les{' '}
              <Link to="/conditions" target="_blank">
                conditions d'utilisation
              </Link>
            </span>
          </label>
        </div>

        <button 
          type="submit" 
          className="auth-submit-btn"
          disabled={loading}
        >
          {loading ? (
            <span className="spinner"></span>
          ) : (
            'S\'inscrire'
          )}
        </button>
      </form>

      <div className="auth-footer">
        <p>
          Déjà un compte ?{' '}
          <Link to="/login" className="auth-link">
            Se connecter
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterForm;