import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  FiBook, 
  FiUser, 
  FiLogOut, 
  FiBell, 
  FiSearch,
  FiMenu,
  FiX
} from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import './navbar.css';

const Navbar = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  
  const { user, logout, isAuthenticated } = useAuth();
  const { notifications, markAsRead, markAllAsRead, getUnreadCount } = useNotification();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/livres?search=${encodeURIComponent(searchTerm)}`);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const unreadCount = getUnreadCount();

  if (!isAuthenticated()) {
    return (
      <nav className="navbar">
        <div className="navbar-brand">
          <Link to="/" className="navbar-logo">
            <FiBook className="logo-icon" />
            <span>Bibliothèque</span>
          </Link>
        </div>

        <div className="navbar-actions">
          <Link to="/login" className="btn btn-primary">Connexion</Link>
          <Link to="/register" className="btn btn-secondary">Inscription</Link>
        </div>
      </nav>
    );
  }

  return (
    <nav className="navbar">
      <button 
        className="mobile-menu-toggle"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        {mobileMenuOpen ? <FiX /> : <FiMenu />}
      </button>

      <div className="navbar-brand">
        <Link to="/" className="navbar-logo">
          <FiBook className="logo-icon" />
          <span>Bibliothèque</span>
        </Link>
      </div>

      <div className={`navbar-search ${mobileMenuOpen ? 'show' : ''}`}>
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            placeholder="Rechercher un livre..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="search-button">
            <FiSearch />
          </button>
        </form>
      </div>

      <div className={`navbar-actions ${mobileMenuOpen ? 'show' : ''}`}>
        <div className="notifications">
          <button 
            className="notification-btn"
            onClick={() => setNotificationsOpen(!notificationsOpen)}
          >
            <FiBell />
            {unreadCount > 0 && (
              <span className="notification-badge">{unreadCount}</span>
            )}
          </button>
          
          {notificationsOpen && (
            <div className="notification-dropdown">
              <div className="notification-header">
                <h4>Notifications</h4>
                {notifications.length > 0 && (
                  <button onClick={() => markAllAsRead()} className="btn-link">
                    Tout marquer comme lu
                  </button>
                )}
              </div>
              
              {notifications.length === 0 ? (
                <div className="notification-empty">
                  Aucune notification
                </div>
              ) : (
                <>
                  {notifications.slice(0, 5).map(notification => (
                    <div
                      key={notification.id}
                      className={`notification-item ${!notification.read ? 'unread' : ''}`}
                      onClick={() => markAsRead(notification.id)}
                    >
                      <div className="notification-content">
                        <strong>{notification.title}</strong>
                        <p>{notification.message}</p>
                        <small>
                          {new Date(notification.date).toLocaleDateString()}
                        </small>
                      </div>
                    </div>
                  ))}
                  
                  {notifications.length > 5 && (
                    <Link to="/notifications" className="notification-view-all">
                      Voir toutes les notifications
                    </Link>
                  )}
                </>
              )}
            </div>
          )}
        </div>

        <div className="user-profile">
          <Link to="/profile" className="user-info">
            <div className="user-avatar">
              {user?.prenom?.charAt(0)}{user?.nom?.charAt(0)}
            </div>
            <div className="user-details">
              <span className="user-name">{user?.prenom} {user?.nom}</span>
              <span className="user-role">{user?.role}</span>
            </div>
          </Link>
          
          <button onClick={handleLogout} className="logout-btn">
            <FiLogOut />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;