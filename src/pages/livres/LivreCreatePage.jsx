import React from 'react';
import { useNavigate } from 'react-router-dom';
import LivreForm from '../../components/livre/LivreForm';
import { livreService } from '../../api/livreService';
import { useNotification } from '../../context/NotificationContext';
import { FiArrowLeft } from 'react-icons/fi';

const LivreCreatePage = () => {
  const navigate = useNavigate();
  const { addNotification } = useNotification();

  const handleSubmit = async (livreData) => {
    try {
      await livreService.createLivre(livreData);
      addNotification({
        title: 'Succès',
        message: 'Livre créé avec succès',
        type: 'success'
      });
      navigate('/livres');
    } catch (error) {
      addNotification({
        title: 'Erreur',
        message: 'Erreur lors de la création du livre',
        type: 'error'
      });
    }
  };

  const handleCancel = () => {
    navigate('/livres');
  };

  return (
    <div className="livre-create-page">
      <div className="page-header">
        <button onClick={() => navigate('/livres')} className="btn btn-secondary">
          <FiArrowLeft /> Retour
        </button>
        <h1>Ajouter un nouveau livre</h1>
      </div>

      <div className="page-content">
        <div className="form-container">
          <LivreForm
            onSubmit={handleSubmit}
            onCancel={handleCancel}
          />
        </div>
      </div>
    </div>
  );
};

export default LivreCreatePage;