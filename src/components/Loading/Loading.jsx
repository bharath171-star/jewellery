import React from 'react';
import { FaSpinner, FaGem } from 'react-icons/fa';
import './Loading.css';

const Loading = ({ 
  size = 'medium', 
  message = 'Loading...', 
  type = 'spinner',
  overlay = false,
  fullscreen = false 
}) => {
  const getLoadingIcon = () => {
    switch (type) {
      case 'spinner':
        return <FaSpinner className="loading-icon spinner" />;
      case 'gem':
        return <FaGem className="loading-icon gem" />;
      case 'dots':
        return (
          <div className="dots-loading">
            <div className="dot"></div>
            <div className="dot"></div>
            <div className="dot"></div>
          </div>
        );
      case 'pulse':
        return <div className="pulse-loading"></div>;
      default:
        return <FaSpinner className="loading-icon spinner" />;
    }
  };

  const containerClass = `
    loading-container 
    ${size} 
    ${overlay ? 'overlay' : ''} 
    ${fullscreen ? 'fullscreen' : ''}
  `.trim();

  return (
    <div className={containerClass}>
      <div className="loading-content">
        {getLoadingIcon()}
        {message && <p className="loading-message">{message}</p>}
      </div>
    </div>
  );
};

export default Loading;
