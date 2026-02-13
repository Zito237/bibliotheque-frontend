import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowUp, FiArrowDown, FiTrendingUp } from 'react-icons/fi';
import './dashboardCard.css';

const DashboardCard = ({ title, value, change, icon, color = 'primary', link, onClick }) => {
  const getColorClass = () => {
    switch (color) {
      case 'primary': return 'card-primary';
      case 'secondary': return 'card-secondary';
      case 'success': return 'card-success';
      case 'danger': return 'card-danger';
      case 'warning': return 'card-warning';
      case 'info': return 'card-info';
      case 'purple': return 'card-purple';
      default: return 'card-primary';
    }
  };

  const getChangeIcon = () => {
    if (!change) return null;
    
    if (change.startsWith('+')) {
      return <FiArrowUp className="change-icon positive" />;
    } else if (change.startsWith('-')) {
      return <FiArrowDown className="change-icon negative" />;
    }
    return <FiTrendingUp className="change-icon neutral" />;
  };

  const content = (
    <div className={`dashboard-card ${getColorClass()}`}>
      <div className="card-header">
        <div className="card-icon">
          {icon}
        </div>
        <div className="card-change">
          {change && (
            <span className={`change-text ${change.startsWith('+') ? 'positive' : 'negative'}`}>
              {getChangeIcon()} {change}
            </span>
          )}
        </div>
      </div>
      
      <div className="card-content">
        <h3 className="card-value">{value}</h3>
        <p className="card-title">{title}</p>
      </div>
      
      <div className="card-footer">
        {link ? (
          <Link to={link} className="card-link">
            Voir détails →
          </Link>
        ) : (
          <span className="card-nolink">Aperçu</span>
        )}
      </div>
    </div>
  );

  if (onClick) {
    return (
      <button className="card-button" onClick={onClick}>
        {content}
      </button>
    );
  }

  return content;
};

export default DashboardCard;