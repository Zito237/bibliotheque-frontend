import React from 'react';
import { useNavigate } from 'react-router-dom';
import MembreForm from '../../components/membre/MembreForm';
import { membreService } from '../../api/membreService';
import { useNotification } from '../../context/NotificationContext';
import { FiArrowLeft } from 'react-icons/fi';

const MembreCreatePage = () => {
  const navigate = useNavigate();
  const { addNotification } = useNotification();

  const handleSubmit = async (membreData) => {
    try {
      await membreService.createMembre(membreData);
      addNotification({
        title: 'Succès',
        message: 'Membre créé avec succès',
        type: 'success'
      });
      navigate('/membres');
    } catch (error) {
      addNotification({
        title: 'Erreur',
        message: 'Erreur lors de la création du membre',
        type: 'error'
      });
    }
  };

  const handleCancel = () => {
    navigate('/membres');
  };

  return (
    <div className="membre-create-page">
      <div className="page-header">
        <button onClick={() => navigate('/membres')} className="btn btn-secondary">
          <FiArrowLeft /> Retour
        </button>
        <h1>Ajouter un nouveau membre</h1>
      </div>

      <div className="page-content">
        <div className="form-container">
          <MembreForm
            onSubmit={handleSubmit}
            onCancel={handleCancel}
          />
        </div>
      </div>
    </div>
  );
};

export default MembreCreatePage;