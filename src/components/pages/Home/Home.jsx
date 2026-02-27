import React from 'react';
import { NavLink } from 'react-router-dom';
import Section from '../../ui/Section/Section';
import Button from '../../ui/Button/Button';
import './Home.css';

const Home = () => {
  return (
    <div className="page-home">
      <Section id="hero" bgColor="background" className="hero-section">
        <div className="row align-items-center">
          <div className="col-lg-6 hero-content animate-fade-in delay-100">
            <span className="hero-subtitle">Nobel-Caliber Scientist</span>
            <h1 className="hero-title">Rosalind <br/>Franklin.</h1>
            <p className="hero-description">
              The unsung hero of DNA. A brilliant chemist and X-ray crystallographer 
              whose work was central to the understanding of the molecular structures of 
              DNA, RNA, viruses, coal, and graphite.
            </p>
            <div className="hero-actions">
              <NavLink to="/biography">
                 <Button variant="primary">Explore Biography</Button>
              </NavLink>
              <NavLink to="/research">
                 <Button variant="outline">View Research</Button>
              </NavLink>
            </div>
            <div className="hero-stats mt-5">
              <div className="stat-item">
                <h3>1920</h3>
                <p>Born</p>
              </div>
              <div className="stat-item">
                 <h3>1958</h3>
                <p>Died</p>
              </div>
              <div className="stat-item">
                 <h3>Photo 51</h3>
                <p>Legacy</p>
              </div>
            </div>
          </div>
          <div className="col-lg-6 hero-image-container animate-fade-in delay-300">
            <div className="hero-image-wrapper">
               {/* Placeholder for Roslind Image - elegant frame */}
               <div className="image-placeholder">
                  <div className="decorative-element one bg-tertiary"></div>
                  <div className="decorative-element two bg-secondary"></div>
                  <img 
                    src="/images/hero.png" 
                    alt="Rosalind Franklin" 
                    className="hero-img"
                  />
               </div>
            </div>
          </div>
        </div>
      </Section>

      <Section id="quote" bgColor="primary" className="quote-section text-center">
         <div className="col-md-8 mx-auto animate-fade-in delay-200">
            <h2 className="quote-text">
               "Science and everyday life cannot and should not be separated."
            </h2>
            <p className="quote-author">— Rosalind Elsie Franklin</p>
         </div>
      </Section>
    </div>
  );
};

export default Home;
