import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiMail, FiCheckCircle } from 'react-icons/fi';
import '../components/auth/auth.css';

const ForgotPasswordPage = () => {
  const { forgotPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await forgotPassword(email);
      setSuccess(true);
    } catch (err) {
      setError(err.message || 'Erreur lors de la demande');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="auth-form-container">
        <div className="auth-success">
          <FiCheckCircle size={48} />
          <h2>Email envoyé !</h2>
          <p>
            Si un compte existe avec l'adresse <strong>{email}</strong>,
            vous recevrez un email avec les instructions pour réinitialiser votre mot de passe.
          </p>
          <Link to="/login" className="auth-submit-btn" style={{ textDecoration: 'none', marginTop: '1rem' }}>
            Retour à la connexion
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-form-container">
      <div className="auth-form-header">
        <h2>Mot de passe oublié</h2>
        <p>
          Saisissez votre adresse email pour recevoir un lien de réinitialisation
        </p>
      </div>

      {error && (
        <div className="auth-error">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="auth-form">
        <div className="form-group">
          <label htmlFor="email">
            <FiMail className="input-icon" />
            Email
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="votre@email.com"
            required
            disabled={loading}
          />
        </div>

        <button 
          type="submit" 
          className="auth-submit-btn"
          disabled={loading}
        >
          {loading ? <span className="spinner"></span> : 'Envoyer'}
        </button>
      </form>

      <div className="auth-footer">
        <p>
          <Link to="/login" className="auth-link">
            Retour à la connexion
          </Link>
        </p>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;