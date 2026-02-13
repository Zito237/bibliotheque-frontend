import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import LivreForm from '../../components/livre/LivreForm';
import { livreService } from '../../api/livreService';
import { useNotification } from '../../context/NotificationContext';
import Loader from '../../components/common/Loader';
import ErrorMessage from '../../components/common/ErrorMessage';
import { FiArrowLeft } from 'react-icons/fi';

const LivreEditPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addNotification } = useNotification();
  const [livre, setLivre] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchLivre();
  }, [id]);

  const fetchLivre = async () => {
    try {
      setLoading(true);
      const response = await livreService.getLivreById(id);
      setLivre(response.data);
    } catch (err) {
      setError(err.message);
      addNotification({
        title: 'Erreur',
        message: 'Impossible de charger le livre',
        type: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (livreData) => {
    try {
      await livreService.updateLivre(id, livreData);
      addNotification({
        title: 'Succès',
        message: 'Livre mis à jour avec succès',
        type: 'success'
      });
      navigate(`/livres/${id}`);
    } catch (error) {
      addNotification({
        title: 'Erreur',
        message: 'Erreur lors de la mise à jour du livre',
        type: 'error'
      });
    }
  };

  const handleCancel = () => {
    navigate(`/livres/${id}`);
  };

  if (loading) return <Loader text="Chargement du livre..." />;
  if (error) return <ErrorMessage error={error} />;
  if (!livre) return <ErrorMessage error="Livre non trouvé" />;

  return (
    <div className="livre-edit-page">
      <div className="page-header">
        <button onClick={() => navigate(`/livres/${id}`)} className="btn btn-secondary">
          <FiArrowLeft /> Retour
        </button>
        <h1>Modifier le livre: {livre.titre}</h1>
      </div>

      <div className="page-content">
        <div className="form-container">
          <LivreForm
            livre={livre}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
          />
        </div>
      </div>
    </div>
  );
};

export default LivreEditPage;