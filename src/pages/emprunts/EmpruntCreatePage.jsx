import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { empruntService } from '../../api/empruntService';
import { livreService } from '../../api/livreService';
import { membreService } from '../../api/membreService';
import { useNotification } from '../../context/NotificationContext';
import Loader from '../../components/common/Loader';
import ErrorMessage from '../../components/common/ErrorMessage';
import { FiArrowLeft, FiSearch, FiCheck, FiX } from 'react-icons/fi';

const EmpruntCreatePage = () => {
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
      setLivre(response.data);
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
      const response = await livreService.searchLivres(searchLivre, '', true);
      setLivresResult(response.data.slice(0, 5));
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

    if (!livre.disponible) {
      addNotification({
        title: 'Erreur',
        message: 'Ce livre n\'est pas disponible',
        type: 'error'
      });
      return;
    }

    try {
      setLoading(true);
      const empruntData = {
        livreId: livre.id,
        membreId: membre.id
      };

      await empruntService.emprunterLivre(empruntData);
      
      addNotification({
        title: 'Succès',
        message: 'Livre emprunté avec succès',
        type: 'success'
      });
      
      navigate('/emprunts');
    } catch (err) {
      addNotification({
        title: 'Erreur',
        message: err.response?.data?.message || 'Erreur lors de l\'emprunt',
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
    } else {
      setMembre(null);
      setSearchMembre('');
    }
  };

  if (loading) return <Loader text="Chargement..." />;

  return (
    <div className="emprunt-create-page">
      <div className="page-header">
        <button onClick={() => navigate('/emprunts')} className="btn btn-secondary">
          <FiArrowLeft /> Retour
        </button>
        <h1>Nouvel emprunt</h1>
      </div>

      {error && <ErrorMessage error={error} onClose={() => setError(null)} />}

      <div className="page-content">
        <div className="emprunt-form">
          {/* Sélection du livre */}
          <div className="form-section">
            <h3>1. Sélectionner un livre</h3>
            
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
                          <span className={`availability ${livre.disponible ? 'available' : 'unavailable'}`}>
                            {livre.disponible ? 'Disponible' : 'Non disponible'}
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

          {/* Informations de l'emprunt */}
          <div className="form-section">
            <h3>3. Informations de l'emprunt</h3>
            
            {livre && membre && (
              <div className="emprunt-summary">
                <div className="summary-row">
                  <span className="summary-label">Livre:</span>
                  <span className="summary-value">{livre.titre}</span>
                </div>
                <div className="summary-row">
                  <span className="summary-label">Membre:</span>
                  <span className="summary-value">{membre.prenom} {membre.nom}</span>
                </div>
                <div className="summary-row">
                  <span className="summary-label">Date d'emprunt:</span>
                  <span className="summary-value">{new Date().toLocaleDateString()}</span>
                </div>
                <div className="summary-row">
                  <span className="summary-label">Date de retour prévue:</span>
                  <span className="summary-value">
                    {new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toLocaleDateString()}
                    <small> (14 jours)</small>
                  </span>
                </div>
                
                {!livre.disponible && (
                  <div className="warning-message">
                    <strong>⚠️ Attention:</strong> Ce livre n'est pas disponible pour l'emprunt.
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
              onClick={() => navigate('/emprunts')}
              className="btn btn-secondary"
            >
              Annuler
            </button>
            <button
              onClick={handleSubmit}
              disabled={!livre || !membre || loading}
              className="btn btn-primary"
            >
              {loading ? 'Enregistrement...' : 'Confirmer l\'emprunt'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmpruntCreatePage;