import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  FiHome,
  FiBook,
  FiUsers,
  FiCalendar,
  FiClock,
  FiBarChart2,
  FiSettings,
  FiChevronLeft,
  FiChevronRight
} from 'react-icons/fi';
import './sidebar.css';

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);

  const menuItems = [
    {
      path: '/',
      icon: <FiHome />,
      label: 'Dashboard',
      exact: true
    },
    {
      path: '/livres',
      icon: <FiBook />,
      label: 'Livres'
    },
    {
      path: '/membres',
      icon: <FiUsers />,
      label: 'Membres'
    },
    {
      path: '/emprunts',
      icon: <FiCalendar />,
      label: 'Emprunts'
    },
    {
      path: '/reservations',
      icon: <FiClock />,
      label: 'Réservations'
    },
    {
      path: '/stats',
      icon: <FiBarChart2 />,
      label: 'Statistiques'
    },
    {
      path: '/settings',
      icon: <FiSettings />,
      label: 'Paramètres'
    }
  ];

  const subMenuItems = [
    {
      path: '/emprunts/en-retard',
      label: 'Emprunts en retard'
    },
    {
      path: '/livres/populaires',
      label: 'Livres populaires'
    },
    {
      path: '/membres/actifs',
      label: 'Membres actifs'
    }
  ];

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <button
        className="sidebar-toggle"
        onClick={() => setCollapsed(!collapsed)}
      >
        {collapsed ? <FiChevronRight /> : <FiChevronLeft />}
      </button>

      <div className="sidebar-menu">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.exact}
            className={({ isActive }) =>
              `menu-item ${isActive ? 'active' : ''}`
            }
          >
            <span className="menu-icon">{item.icon}</span>
            {!collapsed && <span className="menu-label">{item.label}</span>}
          </NavLink>
        ))}
      </div>

      {!collapsed && (
        <div className="sidebar-submenu">
          <h3 className="submenu-title">Vues rapides</h3>
          {subMenuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `submenu-item ${isActive ? 'active' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      )}

      {!collapsed && (
        <div className="sidebar-footer">
          <div className="library-info">
            <h4>Bibliothèque Universitaire</h4>
            <p>Horaires: 9h-18h</p>
            <p>Contact: bibliotheque@univ.fr</p>
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;