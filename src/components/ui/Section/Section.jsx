import React from 'react';
import './Section.css';

/**
 * Reusable section layout component
 * @param {Object} props
 * @param {React.ReactNode} props.children - Section content
 * @param {string} props.id - Section ID
 * @param {string} props.className - Additional CSS classes
 * @param {'light' | 'dark' | 'primary' | 'secondary' | 'tertiary'} props.bgColor - Background color variant
 * @param {boolean} props.animate - Whether to apply entry animation
 */
const Section = ({ 
  children, 
  id, 
  className = '', 
  bgColor = 'light',
  animate = true
}) => {
  return (
    <section 
      id={id} 
      className={`elegant-section bg-${bgColor} ${animate ? 'animate-fade-in' : ''} ${className}`}
    >
      <div className="container section-container">
        {children}
      </div>
    </section>
  );
};

export default Section;
