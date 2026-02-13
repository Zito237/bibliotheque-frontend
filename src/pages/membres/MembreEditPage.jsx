import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import MembreForm from '../../components/membre/MembreForm';
import { membreService } from '../../api/membreService';
import { useNotification } from '../../context/NotificationContext';
import Loader from '../../components/common/Loader';
import ErrorMessage from '../../components/common/ErrorMessage';
import { FiArrowLeft } from 'react-icons/fi';

const MembreEditPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addNotification } = useNotification();
  const [membre, setMembre] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMembre();
  }, [id]);

  const fetchMembre = async () => {
    try {
      setLoading(true);
      const response = await membreService.getMembreById(id);
      setMembre(response.data);
    } catch (err) {
      setError(err.message);
      addNotification({
        title: 'Erreur',
        message: 'Impossible de charger le membre',
        type: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (membreData) => {
    try {
      await membreService.updateMembre(id, membreData);
      addNotification({
        title: 'Succès',
        message: 'Membre mis à jour avec succès',
        type: 'success'
      });
      navigate(`/membres/${id}`);
    } catch (error) {
      addNotification({
        title: 'Erreur',
        message: 'Erreur lors de la mise à jour du membre',
        type: 'error'
      });
    }
  };

  const handleCancel = () => {
    navigate(`/membres/${id}`);
  };

  if (loading) return <Loader text="Chargement du membre..." />;
  if (error) return <ErrorMessage error={error} />;
  if (!membre) return <ErrorMessage error="Membre non trouvé" />;

  return (
    <div className="membre-edit-page">
      <div className="page-header">
        <button onClick={() => navigate(`/membres/${id}`)} className="btn btn-secondary">
          <FiArrowLeft /> Retour
        </button>
        <h1>Modifier le membre: {membre.prenom} {membre.nom}</h1>
      </div>

      <div className="page-content">
        <div className="form-container">
          <MembreForm
            membre={membre}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
          />
        </div>
      </div>
    </div>
  );
};

export default MembreEditPage;