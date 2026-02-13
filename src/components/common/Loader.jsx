import React from 'react';
import './loader.css';

const Loader = ({ size = 'medium', text = 'Chargement...' }) => {
  const sizeClass = `loader-${size}`;

  return (
    <div className="loader-container">
      <div className={`loader ${sizeClass}`}>
        <div className="loader-spinner"></div>
      </div>
      {text && <p className="loader-text">{text}</p>}
    </div>
  );
};

export const PageLoader = () => (
  <div className="page-loader">
    <Loader size="large" text="Chargement de la page..." />
  </div>
);

export const ButtonLoader = ({ text = 'Chargement...' }) => (
  <div className="button-loader">
    <div className="button-spinner"></div>
    <span>{text}</span>
  </div>
);

export default Loader;