import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { livreService } from '../../api/livreService';
import { FormErrorMessage } from '../common/ErrorMessage';
import './livreForm.css';

const categories = [
  'Roman', 'Policier', 'Science-fiction', 'Fantasy', 'Biographie',
  'Histoire', 'Science', 'Philosophie', 'Art', 'Jeunesse',
  'Poésie', 'Théâtre', 'Essai', 'Guide', 'Manga', 'BD'
];

const LivreForm = ({ livre, onSubmit, onCancel }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [coverFile, setCoverFile] = useState(null);
  const [coverPreview, setCoverPreview] = useState(null);

  const { 
    register, 
    handleSubmit, 
    formState: { errors },
    setValue,
    reset,
    watch
  } = useForm({
    defaultValues: livre || {
      disponible: true,
      nombreExemplaires: 1,
      anneePublication: new Date().getFullYear()
    }
  });

  const disponible = watch('disponible');

  useEffect(() => {
    if (livre) {
      reset(livre);
      if (livre.imageCouverture) {
        setCoverPreview(
          `${process.env.REACT_APP_API_URL}/uploads/${livre.imageCouverture}`
        );
      }
    }
  }, [livre, reset]);

  const handleCoverChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Veuillez sélectionner une image');
        return;
      }
      if (file.size > 5 * 1024 * 1024) { // 5MB
        alert('L\'image ne doit pas dépasser 5MB');
        return;
      }
      
      setCoverFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setCoverPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const validateForm = (data) => {
    const errors = {};
    
    if (!data.isbn || data.isbn.trim().length < 10) {
      errors.isbn = 'ISBN doit avoir au moins 10 caractères';
    }
    
    if (!data.titre || data.titre.trim().length < 2) {
      errors.titre = 'Titre doit avoir au moins 2 caractères';
    }
    
    if (!data.auteur || data.auteur.trim().length < 2) {
      errors.auteur = 'Auteur doit avoir au moins 2 caractères';
    }
    
    if (!data.editeur || data.editeur.trim().length < 2) {
      errors.editeur = 'Éditeur doit avoir au moins 2 caractères';
    }
    
    if (!data.anneePublication || data.anneePublication < 1000 || data.anneePublication > new Date().getFullYear()) {
      errors.anneePublication = 'Année invalide';
    }
    
    if (!data.categorie || data.categorie.trim().length < 2) {
      errors.categorie = 'Catégorie doit avoir au moins 2 caractères';
    }
    
    if (!data.nombreExemplaires || data.nombreExemplaires < 1) {
      errors.nombreExemplaires = 'Minimum 1 exemplaire';
    }
    
    return errors;
  };

  const handleFormSubmit = async (data) => {
    const validationErrors = validateForm(data);
    
    if (Object.keys(validationErrors).length > 0) {
      // Afficher les erreurs
      Object.keys(validationErrors).forEach(key => {
        // Vous pouvez gérer les erreurs différemment ici
        console.error(`${key}: ${validationErrors[key]}`);
      });
      alert('Veuillez corriger les erreurs dans le formulaire');
      return;
    }
    
    setIsSubmitting(true);
    try {
      let livreId;
      
      if (livre) {
        // Mise à jour
        const response = await livreService.updateLivre(livre.id, data);
        livreId = livre.id;
      } else {
        // Création
        const response = await livreService.createLivre(data);
        livreId = response.data.id;
      }
      
      // Upload de la couverture si sélectionnée
      if (coverFile && livreId) {
        await livreService.uploadCover(livreId, coverFile);
      }
      
      onSubmit?.(data);
    } catch (error) {
      console.error('Erreur lors de la soumission:', error);
      alert('Une erreur est survenue lors de la sauvegarde');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="livre-form">
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="isbn">ISBN *</label>
          <input
            id="isbn"
            type="text"
            {...register('isbn', { required: true })}
            className={errors.isbn ? 'has-error' : ''}
            placeholder="978-2-1234-5678-9"
          />
          {errors.isbn && <FormErrorMessage errors={errors} field="isbn" />}
        </div>

        <div className="form-group">
          <label htmlFor="titre">Titre *</label>
          <input
            id="titre"
            type="text"
            {...register('titre', { required: true })}
            className={errors.titre ? 'has-error' : ''}
            placeholder="Titre du livre"
          />
          {errors.titre && <FormErrorMessage errors={errors} field="titre" />}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="auteur">Auteur *</label>
          <input
            id="auteur"
            type="text"
            {...register('auteur', { required: true })}
            className={errors.auteur ? 'has-error' : ''}
            placeholder="Nom de l'auteur"
          />
          {errors.auteur && <FormErrorMessage errors={errors} field="auteur" />}
        </div>

        <div className="form-group">
          <label htmlFor="editeur">Éditeur *</label>
          <input
            id="editeur"
            type="text"
            {...register('editeur', { required: true })}
            className={errors.editeur ? 'has-error' : ''}
            placeholder="Maison d'édition"
          />
          {errors.editeur && <FormErrorMessage errors={errors} field="editeur" />}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="anneePublication">Année de publication *</label>
          <input
            id="anneePublication"
            type="number"
            {...register('anneePublication', { 
              required: true,
              valueAsNumber: true 
            })}
            className={errors.anneePublication ? 'has-error' : ''}
            min="1000"
            max={new Date().getFullYear()}
          />
          {errors.anneePublication && <FormErrorMessage errors={errors} field="anneePublication" />}
        </div>

        <div className="form-group">
          <label htmlFor="categorie">Catégorie *</label>
          <select
            id="categorie"
            {...register('categorie', { required: true })}
            className={errors.categorie ? 'has-error' : ''}
          >
            <option value="">Sélectionner une catégorie</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          {errors.categorie && <FormErrorMessage errors={errors} field="categorie" />}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="nombreExemplaires">Nombre d'exemplaires *</label>
          <input
            id="nombreExemplaires"
            type="number"
            {...register('nombreExemplaires', { 
              required: true,
              valueAsNumber: true 
            })}
            className={errors.nombreExemplaires ? 'has-error' : ''}
            min="1"
          />
          {errors.nombreExemplaires && <FormErrorMessage errors={errors} field="nombreExemplaires" />}
        </div>

        <div className="form-group">
          <label htmlFor="disponible">Disponibilité</label>
          <div className="checkbox-group">
            <input
              id="disponible"
              type="checkbox"
              {...register('disponible')}
            />
            <label htmlFor="disponible" className="checkbox-label">
              Livre disponible
            </label>
          </div>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          {...register('description')}
          className={errors.description ? 'has-error' : ''}
          rows="4"
          placeholder="Description du livre..."
        />
        {errors.description && <FormErrorMessage errors={errors} field="description" />}
      </div>

      <div className="form-group">
        <label>Couverture du livre</label>
        <div className="cover-upload">
          <div className="cover-preview">
            {coverPreview ? (
              <img src={coverPreview} alt="Aperçu" />
            ) : (
              <div className="cover-placeholder">
                Aucune image sélectionnée
              </div>
            )}
          </div>
          <div className="cover-actions">
            <input
              type="file"
              id="coverFile"
              accept="image/*"
              onChange={handleCoverChange}
              className="file-input"
            />
            <label htmlFor="coverFile" className="btn btn-secondary">
              Choisir une image
            </label>
            {coverPreview && (
              <button
                type="button"
                onClick={() => {
                  setCoverFile(null);
                  setCoverPreview(null);
                }}
                className="btn btn-danger"
              >
                Supprimer
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="form-actions">
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn btn-primary"
        >
          {isSubmitting ? 'Enregistrement...' : (livre ? 'Mettre à jour' : 'Créer le livre')}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="btn btn-secondary"
        >
          Annuler
        </button>
      </div>
    </form>
  );
};

export default LivreForm;