import React, { useState, useEffect } from 'react';
import { 
  FiBook, 
  FiUsers, 
  FiCalendar, 
  FiClock,
  FiTrendingUp,
  FiAlertCircle
} from 'react-icons/fi';
import { statsService } from '../api/statsService';
import DashboardCard from '../components/stats/DashboardCard';
import ChartLivresPopulaires from '../components/stats/ChartLivresPopulaires';
import ChartMembresActifs from '../components/stats/ChartMembresActifs';
import TauxOccupation from '../components/stats/TauxOccupation';
import Loader from '../components/common/Loader';
import ErrorMessage from '../components/common/ErrorMessage';
import './dashboard.css';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      setLoading(true);
      const response = await statsService.getDashboardStats();
      setStats(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader text="Chargement du dashboard..." />;
  if (error) return <ErrorMessage error={error} />;
  if (!stats) return null;

  const statCards = [
    {
      title: 'Livres',
      value: stats.totalLivres,
      change: '+12%',
      icon: <FiBook />,
      color: 'primary',
      link: '/livres'
    },
    {
      title: 'Membres',
      value: stats.totalMembres,
      change: '+5%',
      icon: <FiUsers />,
      color: 'success',
      link: '/membres'
    },
    {
      title: 'Emprunts actifs',
      value: stats.empruntsActifs,
      icon: <FiCalendar />,
      color: 'warning',
      link: '/emprunts'
    },
    {
      title: 'En retard',
      value: stats.empruntsEnRetard,
      icon: <FiAlertCircle />,
      color: 'danger',
      link: '/emprunts/en-retard'
    },
    {
      title: 'Réservations',
      value: stats.reservationsActives,
      icon: <FiClock />,
      color: 'info',
      link: '/reservations'
    },
    {
      title: 'Taux d\'occupation',
      value: `${stats.tauxOccupation}%`,
      change: '+2%',
      icon: <FiTrendingUp />,
      color: 'purple'
    }
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Tableau de bord</h1>
        <p className="dashboard-subtitle">
          Aperçu général de la bibliothèque
        </p>
      </div>

      <div className="dashboard-grid">
        <div className="stats-cards">
          {statCards.map((card, index) => (
            <DashboardCard key={index} {...card} />
          ))}
        </div>

        <div className="charts-section">
          <div className="chart-row">
            <div className="chart-container">
              <h3>Livres les plus empruntés</h3>
              <ChartLivresPopulaires />
            </div>
            <div className="chart-container">
              <h3>Membres les plus actifs</h3>
              <ChartMembresActifs />
            </div>
          </div>

          <div className="chart-row">
            <div className="chart-container full-width">
              <h3>Taux d'occupation mensuel</h3>
              <TauxOccupation />
            </div>
          </div>
        </div>

        <div className="recent-activity">
          <div className="activity-section">
            <h3>Derniers emprunts</h3>
            <ul className="activity-list">
              {stats.derniersEmprunts?.map((emprunt) => (
                <li key={emprunt.id} className="activity-item">
                  <div className="activity-icon">
                    <FiBook />
                  </div>
                  <div className="activity-content">
                    <strong>{emprunt.livre.titre}</strong>
                    <p>Emprunté par {emprunt.membre.nom}</p>
                    <small>
                      {new Date(emprunt.dateEmprunt).toLocaleDateString()}
                    </small>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="activity-section">
            <h3>Livres bientôt en retard</h3>
            <ul className="activity-list">
              {stats.empruntsProcheRetard?.map((emprunt) => (
                <li key={emprunt.id} className="activity-item warning">
                  <div className="activity-icon">
                    <FiAlertCircle />
                  </div>
                  <div className="activity-content">
                    <strong>{emprunt.livre.titre}</strong>
                    <p>Par {emprunt.membre.nom}</p>
                    <small>
                      Retour prévu: {new Date(emprunt.dateRetourPrevue).toLocaleDateString()}
                    </small>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="quick-actions">
        <h3>Actions rapides</h3>
        <div className="action-buttons">
          <a href="/livres/nouveau" className="btn btn-primary">
            Ajouter un livre
          </a>
          <a href="/membres/nouveau" className="btn btn-success">
            Ajouter un membre
          </a>
          <a href="/emprunts/nouveau" className="btn btn-warning">
            Nouvel emprunt
          </a>
          <a href="/reservations/nouveau" className="btn btn-info">
            Nouvelle réservation
          </a>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;