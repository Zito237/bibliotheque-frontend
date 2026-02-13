import React from 'react';
import { FiAlertCircle, FiX } from 'react-icons/fi';
import './error.css';

const ErrorMessage = ({ 
  error, 
  onClose, 
  title = 'Erreur',
  variant = 'danger',
  showIcon = true,
  dismissible = false 
}) => {
  if (!error) return null;

  const variants = {
    danger: 'error-danger',
    warning: 'error-warning',
    info: 'error-info',
    success: 'error-success'
  };

  return (
    <div className={`error-message ${variants[variant]}`}>
      <div className="error-content">
        {showIcon && <FiAlertCircle className="error-icon" />}
        <div className="error-details">
          <strong className="error-title">{title}</strong>
          <p className="error-text">
            {typeof error === 'string' 
              ? error 
              : error.message || 'Une erreur est survenue'}
          </p>
          {error.details && (
            <ul className="error-list">
              {Object.entries(error.details).map(([key, value]) => (
                <li key={key}>{value}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
      
      {dismissible && onClose && (
        <button onClick={onClose} className="error-close">
          <FiX />
        </button>
      )}
    </div>
  );
};

// Composant pour les erreurs de validation de formulaire
export const FormErrorMessage = ({ errors, field }) => {
  if (!errors || !errors[field]) return null;

  const error = errors[field];

  return (
    <div className="form-error">
      <FiAlertCircle className="form-error-icon" />
      <span>{error.message || error}</span>
    </div>
  );
};

export default ErrorMessage;