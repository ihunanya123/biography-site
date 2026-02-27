import React from 'react';
import './Button.css';

/**
 * Reusable elegant button component
 * @param {Object} props
 * @param {React.ReactNode} props.children - Button content
 * @param {'primary' | 'secondary' | 'outline'} props.variant - Button style variant
 * @param {string} props.className - Additional CSS classes
 * @param {Function} props.onClick - Click handler
 */
const Button = ({ children, variant = 'primary', className = '', onClick, ...rest }) => {
  return (
    <button 
      className={`elegant-btn elegant-btn-${variant} ${className}`} 
      onClick={onClick}
      {...rest}
    >
      <span className="elegant-btn-content">{children}</span>
    </button>
  );
};

export default Button;
