import React from 'react';
import { useForm } from 'react-hook-form';
import { FormErrorMessage } from '../common/ErrorMessage';

const MembreForm = ({ membre, onSubmit, onCancel }) => {
  const { 
    register, 
    handleSubmit, 
    formState: { errors, isSubmitting },
    reset 
  } = useForm({
    defaultValues: membre || {
      dateInscription: new Date().toISOString().split('T')[0],
      actif: true
    }
  });

  const validateForm = (data) => {
    const errors = {};
    
    if (!data.numero || data.numero.trim().length < 1) {
      errors.numero = 'Numéro de membre requis';
    }
    
    if (!data.nom || data.nom.trim().length < 2) {
      errors.nom = 'Nom doit avoir au moins 2 caractères';
    }
    
    if (!data.prenom || data.prenom.trim().length < 2) {
      errors.prenom = 'Prénom doit avoir au moins 2 caractères';
    }
    
    if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      errors.email = 'Email invalide';
    }
    
    if (data.telephone && !/^[+]?[0-9\s\-\(\)]{10,}$/.test(data.telephone)) {
      errors.telephone = 'Numéro de téléphone invalide';
    }
    
    if (!data.dateInscription || isNaN(Date.parse(data.dateInscription))) {
      errors.dateInscription = 'Date invalide';
    }
    
    return errors;
  };

  const handleFormSubmit = async (data) => {
    const validationErrors = validateForm(data);
    
    if (Object.keys(validationErrors).length > 0) {
      // Vous pouvez gérer les erreurs différemment ici
      console.error('Validation errors:', validationErrors);
      alert('Veuillez corriger les erreurs dans le formulaire');
      return;
    }
    
    try {
      await onSubmit(data);
    } catch (error) {
      console.error('Erreur lors de la soumission:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="membre-form">
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="numero">Numéro de membre *</label>
          <input
            id="numero"
            type="text"
            {...register('numero', { required: true })}
            className={errors.numero ? 'has-error' : ''}
            placeholder="M0001"
          />
          {errors.numero && <FormErrorMessage errors={errors} field="numero" />}
        </div>

        <div className="form-group">
          <label htmlFor="dateInscription">Date d'inscription *</label>
          <input
            id="dateInscription"
            type="date"
            {...register('dateInscription', { required: true })}
            className={errors.dateInscription ? 'has-error' : ''}
          />
          {errors.dateInscription && <FormErrorMessage errors={errors} field="dateInscription" />}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="nom">Nom *</label>
          <input
            id="nom"
            type="text"
            {...register('nom', { required: true })}
            className={errors.nom ? 'has-error' : ''}
            placeholder="Dupont"
          />
          {errors.nom && <FormErrorMessage errors={errors} field="nom" />}
        </div>

        <div className="form-group">
          <label htmlFor="prenom">Prénom *</label>
          <input
            id="prenom"
            type="text"
            {...register('prenom', { required: true })}
            className={errors.prenom ? 'has-error' : ''}
            placeholder="Jean"
          />
          {errors.prenom && <FormErrorMessage errors={errors} field="prenom" />}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="email">Email *</label>
          <input
            id="email"
            type="email"
            {...register('email', { required: true })}
            className={errors.email ? 'has-error' : ''}
            placeholder="jean.dupont@example.com"
          />
          {errors.email && <FormErrorMessage errors={errors} field="email" />}
        </div>

        <div className="form-group">
          <label htmlFor="telephone">Téléphone</label>
          <input
            id="telephone"
            type="tel"
            {...register('telephone')}
            className={errors.telephone ? 'has-error' : ''}
            placeholder="+33 1 23 45 67 89"
          />
          {errors.telephone && <FormErrorMessage errors={errors} field="telephone" />}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="adresse">Adresse</label>
          <input
            id="adresse"
            type="text"
            {...register('adresse')}
            className={errors.adresse ? 'has-error' : ''}
            placeholder="123 Rue de la République"
          />
          {errors.adresse && <FormErrorMessage errors={errors} field="adresse" />}
        </div>

        <div className="form-group">
          <label htmlFor="ville">Ville</label>
          <input
            id="ville"
            type="text"
            {...register('ville')}
            className={errors.ville ? 'has-error' : ''}
            placeholder="Paris"
          />
          {errors.ville && <FormErrorMessage errors={errors} field="ville" />}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="codePostal">Code postal</label>
          <input
            id="codePostal"
            type="text"
            {...register('codePostal')}
            className={errors.codePostal ? 'has-error' : ''}
            placeholder="75000"
          />
          {errors.codePostal && <FormErrorMessage errors={errors} field="codePostal" />}
        </div>

        <div className="form-group">
          <label htmlFor="actif">Statut</label>
          <div className="checkbox-group">
            <input
              id="actif"
              type="checkbox"
              {...register('actif')}
            />
            <label htmlFor="actif" className="checkbox-label">
              Membre actif
            </label>
          </div>
        </div>
      </div>

      <div className="form-actions">
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn btn-primary"
        >
          {isSubmitting ? 'Enregistrement...' : (membre ? 'Mettre à jour' : 'Créer le membre')}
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

export default MembreForm;