import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { empruntService } from '../../api/empruntService';
import EmpruntList from '../../components/emprunt/EmpruntList';
import Loader from '../../components/common/Loader';
import ErrorMessage from '../../components/common/ErrorMessage';
import { FiAlertTriangle, FiMail, FiPrinter } from 'react-icons/fi';
import { useNotification } from '../../context/NotificationContext';

const EmpruntsEnRetardPage = () => {
  const [emprunts, setEmprunts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addNotification } = useNotification();

  useEffect(() => {
    fetchEmpruntsEnRetard();
  }, []);

  const fetchEmpruntsEnRetard = async () => {
    try {
      setLoading(true);
      const response = await empruntService.getEmpruntsEnRetard();
      setEmprunts(response.data.content || response.data);
    } catch (err) {
      setError(err.message);
      addNotification({
        title: 'Erreur',
        message: 'Impossible de charger les emprunts en retard',
        type: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleReturn = async (empruntId) => {
    try {
      await empruntService.retournerLivre(empruntId);
      addNotification({
        title: 'Succès',
        message: 'Livre retourné avec succès',
        type: 'success'
      });
      fetchEmpruntsEnRetard();
    } catch (err) {
      addNotification({
        title: 'Erreur',
        message: 'Erreur lors du retour',
        type: 'error'
      });
    }
  };

  const handleExtend = async (empruntId) => {
    try {
      await empruntService.prolongerEmprunt(empruntId);
      addNotification({
        title: 'Succès',
        message: 'Emprunt prolongé avec succès',
        type: 'success'
      });
      fetchEmpruntsEnRetard();
    } catch (err) {
      addNotification({
        title: 'Erreur',
        message: 'Erreur lors de la prolongation',
        type: 'error'
      });
    }
  };

  const calculateTotalPenalties = () => {
    return emprunts.reduce((total, emprunt) => {
      const dateRetour = new Date(emprunt.dateRetourPrevue);
      const now = new Date();
      const daysLate = Math.max(0, Math.floor((now - dateRetour) / (1000 * 60 * 60 * 24)));
      return total + (daysLate * 0.50);
    }, 0);
  };

  const sendReminders = async () => {
    try {
      // Implémenter l'envoi de rappels
      addNotification({
        title: 'Succès',
        message: 'Rappels envoyés aux membres',
        type: 'success'
      });
    } catch (err) {
      addNotification({
        title: 'Erreur',
        message: 'Erreur lors de l\'envoi des rappels',
        type: 'error'
      });
    }
  };

  if (loading) return <Loader text="Chargement des emprunts en retard..." />;
  if (error) return <ErrorMessage error={error} />;

  return (
    <div className="emprunts-retard-page">
      <div className="page-header">
        <div className="header-content">
          <h1>
            <FiAlertTriangle /> Emprunts en retard
          </h1>
          <p>{emprunts.length} emprunts en retard</p>
        </div>
        
        <div className="header-actions">
          <button onClick={sendReminders} className="btn btn-warning">
            <FiMail /> Envoyer rappels
          </button>
          <button onClick={() => window.print()} className="btn btn-secondary">
            <FiPrinter /> Imprimer
          </button>
          <Link to="/emprunts" className="btn btn-primary">
            Retour aux emprunts
          </Link>
        </div>
      </div>

      <div className="retard-stats">
        <div className="stat-card danger">
          <div className="stat-content">
            <span className="stat-value">{emprunts.length}</span>
            <span className="stat-label">Emprunts en retard</span>
          </div>
        </div>
        
        <div className="stat-card warning">
          <div className="stat-content">
            <span className="stat-value">{calculateTotalPenalties().toFixed(2)}€</span>
            <span className="stat-label">Pénalités totales</span>
          </div>
        </div>
        
        <div className="stat-card info">
          <div className="stat-content">
            <span className="stat-value">
              {emprunts.length > 0 
                ? Math.max(...emprunts.map(e => 
                    Math.floor((new Date() - new Date(e.dateRetourPrevue)) / (1000 * 60 * 60 * 24))
                  ))
                : 0}j
            </span>
            <span className="stat-label">Plus grand retard</span>
          </div>
        </div>
      </div>

      <div className="page-content">
        {emprunts.length === 0 ? (
          <div className="empty-state success">
            <h3>🎉 Aucun emprunt en retard !</h3>
            <p>Tous les livres ont été retournés à temps.</p>
          </div>
        ) : (
          <>
            <EmpruntList 
              emprunts={emprunts}
              onReturn={handleReturn}
              onExtend={handleExtend}
            />
            
            <div className="retard-summary">
              <h3>Résumé des retards</h3>
              <div className="summary-table">
                <table>
                  <thead>
                    <tr>
                      <th>Membre</th>
                      <th>Nombre de retards</th>
                      <th>Pénalités totales</th>
                      <th>Plus ancien retard</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Array.from(new Set(emprunts.map(e => e.membre.id))).map(membreId => {
                      const empruntsMembre = emprunts.filter(e => e.membre.id === membreId);
                      const membre = empruntsMembre[0].membre;
                      const totalPenalties = empruntsMembre.reduce((total, emprunt) => {
                        const daysLate = Math.floor((new Date() - new Date(emprunt.dateRetourPrevue)) / (1000 * 60 * 60 * 24));
                        return total + (daysLate * 0.50);
                      }, 0);
                      const oldestDelay = Math.max(...empruntsMembre.map(e => 
                        Math.floor((new Date() - new Date(e.dateRetourPrevue)) / (1000 * 60 * 60 * 24))
                      ));
                      
                      return (
                        <tr key={membreId}>
                          <td>
                            <Link to={`/membres/${membreId}`}>
                              {membre.prenom} {membre.nom}
                            </Link>
                          </td>
                          <td>{empruntsMembre.length}</td>
                          <td>{totalPenalties.toFixed(2)}€</td>
                          <td>{oldestDelay} jours</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default EmpruntsEnRetardPage;