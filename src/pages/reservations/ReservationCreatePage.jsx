import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { reservationService } from '../../api/reservationService';
import { livreService } from '../../api/livreService';
import { membreService } from '../../api/membreService';
import { useNotification } from '../../context/NotificationContext';
import Loader from '../../components/common/Loader';
import ErrorMessage from '../../components/common/ErrorMessage';
import { FiArrowLeft, FiSearch, FiCheck, FiX, FiAlertCircle } from 'react-icons/fi';

const ReservationCreatePage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { addNotification } = useNotification();
  
  const [livre, setLivre] = useState(null);
  const [membre, setMembre] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchLivre, setSearchLivre] = useState('');
  const [searchMembre, setSearchMembre] = useState('');
  const [livresResult, setLivresResult] = useState([]);
  const [membresResult, setMembresResult] = useState([]);
  const [searching, setSearching] = useState(false);
  const [livreDisponible, setLivreDisponible] = useState(true);

  useEffect(() => {
    // Vérifier si des paramètres sont passés dans l'URL
    const searchParams = new URLSearchParams(location.search);
    const livreId = searchParams.get('livre');
    const membreId = searchParams.get('membre');

    if (livreId) {
      fetchLivre(livreId);
    }
    if (membreId) {
      fetchMembre(membreId);
    }
  }, [location]);

  const fetchLivre = async (id) => {
    try {
      setLoading(true);
      const response = await livreService.getLivreById(id);
      const livreData = response.data;
      setLivre(livreData);
      setLivreDisponible(livreData.disponible);
    } catch (err) {
      setError('Livre non trouvé');
    } finally {
      setLoading(false);
    }
  };

  const fetchMembre = async (id) => {
    try {
      setLoading(true);
      const response = await membreService.getMembreById(id);
      setMembre(response.data);
    } catch (err) {
      setError('Membre non trouvé');
    } finally {
      setLoading(false);
    }
  };

  const searchLivres = async () => {
    if (!searchLivre.trim()) {
      setLivresResult([]);
      return;
    }

    try {
      setSearching(true);
      const response = await livreService.searchLivres(searchLivre);
      // Filtrer pour ne montrer que les livres non disponibles
      const livresNonDisponibles = response.data.filter(l => !l.disponible);
      setLivresResult(livresNonDisponibles.slice(0, 5));
    } catch (err) {
      console.error('Erreur de recherche:', err);
    } finally {
      setSearching(false);
    }
  };

  const searchMembres = async () => {
    if (!searchMembre.trim()) {
      setMembresResult([]);
      return;
    }

    try {
      setSearching(true);
      const response = await membreService.getAllMembres(0, 5);
      const filtered = response.data.filter(m =>
        m.nom.toLowerCase().includes(searchMembre.toLowerCase()) ||
        m.prenom.toLowerCase().includes(searchMembre.toLowerCase()) ||
        m.email.toLowerCase().includes(searchMembre.toLowerCase())
      );
      setMembresResult(filtered);
    } catch (err) {
      console.error('Erreur de recherche:', err);
    } finally {
      setSearching(false);
    }
  };

  const selectLivre = (livre) => {
    setLivre(livre);
    setLivreDisponible(livre.disponible);
    setLivresResult([]);
    setSearchLivre('');
  };

  const selectMembre = (membre) => {
    setMembre(membre);
    setMembresResult([]);
    setSearchMembre('');
  };

  const handleSubmit = async () => {
    if (!livre || !membre) {
      addNotification({
        title: 'Erreur',
        message: 'Veuillez sélectionner un livre et un membre',
        type: 'error'
      });
      return;
    }

    if (livreDisponible) {
      addNotification({
        title: 'Information',
        message: 'Ce livre est disponible, vous pouvez directement l\'emprunter',
        type: 'info'
      });
      return;
    }

    try {
      setLoading(true);
      const reservationData = {
        livreId: livre.id,
        membreId: membre.id
      };

      await reservationService.createReservation(reservationData);
      
      addNotification({
        title: 'Succès',
        message: 'Réservation créée avec succès',
        type: 'success'
      });
      
      navigate('/reservations');
    } catch (err) {
      addNotification({
        title: 'Erreur',
        message: err.response?.data?.message || 'Erreur lors de la création de la réservation',
        type: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  const clearSelection = (type) => {
    if (type === 'livre') {
      setLivre(null);
      setSearchLivre('');
      setLivreDisponible(true);
    } else {
      setMembre(null);
      setSearchMembre('');
    }
  };

  if (loading) return <Loader text="Chargement..." />;

  return (
    <div className="reservation-create-page">
      <div className="page-header">
        <button onClick={() => navigate('/reservations')} className="btn btn-secondary">
          <FiArrowLeft /> Retour
        </button>
        <h1>Nouvelle réservation</h1>
      </div>

      {error && <ErrorMessage error={error} onClose={() => setError(null)} />}

      <div className="page-content">
        <div className="reservation-form">
          <div className="info-banner">
            <FiAlertCircle className="info-icon" />
            <p>
              <strong>Note:</strong> Vous ne pouvez réserver que les livres qui ne sont pas actuellement disponibles.
              Si un livre est disponible, vous pouvez directement l'emprunter.
            </p>
          </div>

          {/* Sélection du livre */}
          <div className="form-section">
            <h3>1. Sélectionner un livre (non disponible)</h3>
            
            {livre ? (
              <div className="selected-item">
                <div className="selected-content">
                  <strong>{livre.titre}</strong>
                  <p>{livre.auteur} • {livre.categorie}</p>
                  <span className={`availability ${livre.disponible ? 'available' : 'unavailable'}`}>
                    {livre.disponible ? 'Disponible' : 'Non disponible'}
                  </span>
                </div>
                <button onClick={() => clearSelection('livre')} className="btn btn-sm btn-danger">
                  <FiX /> Changer
                </button>
              </div>
            ) : (
              <div className="search-container">
                <div className="search-input-group">
                  <input
                    type="text"
                    placeholder="Rechercher un livre par titre, auteur ou ISBN..."
                    value={searchLivre}
                    onChange={(e) => setSearchLivre(e.target.value)}
                    onKeyUp={(e) => e.key === 'Enter' && searchLivres()}
                    className="search-input"
                  />
                  <button onClick={searchLivres} className="btn btn-primary">
                    <FiSearch /> Rechercher
                  </button>
                </div>
                
                {searching && <Loader text="Recherche en cours..." />}
                
                {livresResult.length > 0 && (
                  <div className="search-results">
                    {livresResult.map((livre) => (
                      <div key={livre.id} className="result-item" onClick={() => selectLivre(livre)}>
                        <div className="result-content">
                          <strong>{livre.titre}</strong>
                          <p>{livre.auteur} • {livre.categorie}</p>
                          <span className="availability unavailable">
                            Non disponible
                          </span>
                        </div>
                        <button className="btn btn-sm btn-success">
                          <FiCheck /> Sélectionner
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Sélection du membre */}
          <div className="form-section">
            <h3>2. Sélectionner un membre</h3>
            
            {membre ? (
              <div className="selected-item">
                <div className="selected-content">
                  <strong>{membre.prenom} {membre.nom}</strong>
                  <p>{membre.email} • #{membre.numero}</p>
                  <span className={`status ${membre.actif ? 'active' : 'inactive'}`}>
                    {membre.actif ? 'Membre actif' : 'Membre inactif'}
                  </span>
                </div>
                <button onClick={() => clearSelection('membre')} className="btn btn-sm btn-danger">
                  <FiX /> Changer
                </button>
              </div>
            ) : (
              <div className="search-container">
                <div className="search-input-group">
                  <input
                    type="text"
                    placeholder="Rechercher un membre par nom, prénom ou email..."
                    value={searchMembre}
                    onChange={(e) => setSearchMembre(e.target.value)}
                    onKeyUp={(e) => e.key === 'Enter' && searchMembres()}
                    className="search-input"
                  />
                  <button onClick={searchMembres} className="btn btn-primary">
                    <FiSearch /> Rechercher
                  </button>
                </div>
                
                {searching && <Loader text="Recherche en cours..." />}
                
                {membresResult.length > 0 && (
                  <div className="search-results">
                    {membresResult.map((membre) => (
                      <div key={membre.id} className="result-item" onClick={() => selectMembre(membre)}>
                        <div className="result-content">
                          <strong>{membre.prenom} {membre.nom}</strong>
                          <p>{membre.email} • #{membre.numero}</p>
                          <span className={`status ${membre.actif ? 'active' : 'inactive'}`}>
                            {membre.actif ? 'Membre actif' : 'Membre inactif'}
                          </span>
                        </div>
                        <button className="btn btn-sm btn-success">
                          <FiCheck /> Sélectionner
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Informations de la réservation */}
          <div className="form-section">
            <h3>3. Informations de la réservation</h3>
            
            {livre && membre && (
              <div className="reservation-summary">
                <div className="summary-row">
                  <span className="summary-label">Livre:</span>
                  <span className="summary-value">{livre.titre}</span>
                </div>
                <div className="summary-row">
                  <span className="summary-label">Membre:</span>
                  <span className="summary-value">{membre.prenom} {membre.nom}</span>
                </div>
                <div className="summary-row">
                  <span className="summary-label">Date de réservation:</span>
                  <span className="summary-value">{new Date().toLocaleDateString()}</span>
                </div>
                <div className="summary-row">
                  <span className="summary-label">Validité:</span>
                  <span className="summary-value">
                    {new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString()}
                    <small> (7 jours)</small>
                  </span>
                </div>
                <div className="summary-row">
                  <span className="summary-label">Position dans la file d'attente:</span>
                  <span className="summary-value">À déterminer</span>
                </div>
                
                {livreDisponible && (
                  <div className="info-message">
                    <strong>ℹ️ Information:</strong> Ce livre est actuellement disponible.
                    Vous pouvez directement l'emprunter au lieu de le réserver.
                  </div>
                )}
                
                {!membre.actif && (
                  <div className="warning-message">
                    <strong>⚠️ Attention:</strong> Ce membre est inactif.
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="form-actions">
            <button
              onClick={() => navigate('/reservations')}
              className="btn btn-secondary"
            >
              Annuler
            </button>
            <button
              onClick={handleSubmit}
              disabled={!livre || !membre || loading || livreDisponible}
              className="btn btn-primary"
            >
              {loading ? 'Enregistrement...' : 'Confirmer la réservation'}
            </button>
            {livreDisponible && (
              <button
                onClick={() => navigate(`/emprunts/nouveau?livre=${livre.id}&membre=${membre.id}`)}
                className="btn btn-success"
              >
                Emprunter directement
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReservationCreatePage;