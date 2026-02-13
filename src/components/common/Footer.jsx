import React from 'react';
import { FiHeart, FiGithub, FiTwitter, FiMail } from 'react-icons/fi';
import './footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>Bibliothèque Universitaire</h4>
          <p>Gestion simplifiée de votre bibliothèque</p>
          <p>Horaires: Lundi - Vendredi, 9h - 18h</p>
        </div>
        
        <div className="footer-section">
          <h4>Contact</h4>
          <p>
            <FiMail className="contact-icon" />
            contact@bibliotheque-univ.fr
          </p>
          <p>📞 +33 1 23 45 67 89</p>
          <p>📍 123 Rue du Savoir, 75000 Paris</p>
        </div>
        
        <div className="footer-section">
          <h4>Liens rapides</h4>
          <ul className="footer-links">
            <li><a href="/faq">FAQ</a></li>
            <li><a href="/guide">Guide d'utilisation</a></li>
            <li><a href="/mentions-legales">Mentions légales</a></li>
            <li><a href="/confidentialite">Politique de confidentialité</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>Suivez-nous</h4>
          <div className="social-links">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              <FiGithub className="social-icon" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <FiTwitter className="social-icon" />
            </a>
            <a href="mailto:contact@bibliotheque-univ.fr">
              <FiMail className="social-icon" />
            </a>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="footer-info">
          <p>
            © {currentYear} Bibliothèque Universitaire. 
            Fait avec <FiHeart className="heart-icon" /> par l'équipe de développement.
          </p>
          <p className="version">Version 1.0.0</p>
        </div>
        
        <div className="footer-stats">
          <span className="stat">📚 1,245 livres</span>
          <span className="stat">👥 342 membres</span>
          <span className="stat">📖 89 emprunts actifs</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;