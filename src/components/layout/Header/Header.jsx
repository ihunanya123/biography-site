import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { Users } from 'lucide-react';
import './Header.css';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [count, setCount] = useState(() => Math.floor(Math.random() * 1000) + 5000);

  // Simulate visitor count
  useEffect(() => {
    const interval = setInterval(() => {
        // Randomly increase the count occasionally 
        if(Math.random() > 0.7) {
            setCount(prev => prev + 1);
        }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`elegant-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container header-container">
        <div className="logo-area">
          <NavLink to="/" className="brand-logo animate-fade-in">
            <span className="logo-initial">R</span>
            <span className="logo-text">Franklin.</span>
          </NavLink>
          <div className="visitor-count animate-fade-in delay-100">
            <span className="count-label"><Users size={12} className="me-1" /> Visitors</span>
            <span className="count-number">{count.toLocaleString()}</span>
          </div>
        </div>

        <nav className="main-nav">
          <ul className="nav-list">
            <li className="nav-item animate-fade-in delay-100">
              <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Home</NavLink>
            </li>
            <li className="nav-item animate-fade-in delay-200">
              <NavLink to="/biography" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Biography</NavLink>
            </li>
            <li className="nav-item animate-fade-in delay-300">
              <NavLink to="/research" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Research</NavLink>
            </li>
             <li className="nav-item animate-fade-in delay-400">
              <NavLink to="/awards" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Awards</NavLink>
            </li>
            <li className="nav-item animate-fade-in delay-500">
              <NavLink to="/works" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Works</NavLink>
            </li>
             <li className="nav-item animate-fade-in delay-600">
              <NavLink to="/gallery" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Gallery</NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
