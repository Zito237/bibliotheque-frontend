import React from 'react';
import { FiAlertTriangle, FiInfo, FiCheckCircle, FiX } from 'react-icons/fi';
import './confirmDialog.css';

const ConfirmDialog = ({
  isOpen,
  title,
  message,
  onConfirm,
  onCancel,
  confirmText = 'Confirmer',
  cancelText = 'Annuler',
  variant = 'info',
  icon,
  children
}) => {
  if (!isOpen) return null;

  const getVariantStyles = () => {
    switch (variant) {
      case 'danger':
        return {
          icon: <FiAlertTriangle />,
          color: 'var(--danger-color)',
          bgColor: 'rgba(231, 76, 60, 0.1)'
        };
      case 'warning':
        return {
          icon: <FiAlertTriangle />,
          color: 'var(--warning-color)',
          bgColor: 'rgba(243, 156, 18, 0.1)'
        };
      case 'success':
        return {
          icon: <FiCheckCircle />,
          color: 'var(--secondary-color)',
          bgColor: 'rgba(46, 204, 113, 0.1)'
        };
      default:
        return {
          icon: <FiInfo />,
          color: 'var(--primary-color)',
          bgColor: 'rgba(52, 152, 219, 0.1)'
        };
    }
  };

  const variantStyles = getVariantStyles();

  return (
    <div className="confirm-dialog-overlay">
      <div className="confirm-dialog">
        <button className="close-btn" onClick={onCancel}>
          <FiX />
        </button>
        
        <div className="dialog-header" style={{ backgroundColor: variantStyles.bgColor }}>
          <div className="dialog-icon" style={{ color: variantStyles.color }}>
            {icon || variantStyles.icon}
          </div>
          <h3>{title}</h3>
        </div>
        
        <div className="dialog-body">
          <p>{message}</p>
          {children}
        </div>
        
        <div className="dialog-footer">
          <button onClick={onCancel} className="btn btn-secondary">
            {cancelText}
          </button>
          <button 
            onClick={onConfirm} 
            className="btn"
            style={{ 
              backgroundColor: variantStyles.color,
              color: 'white'
            }}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;