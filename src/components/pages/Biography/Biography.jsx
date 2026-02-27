import React from 'react';
import Section from '../../ui/Section/Section';
import './Biography.css';

const Biography = () => {
  return (
    <div className="page-biography">
      <Section id="bio-header" bgColor="secondary" className="bio-hero">
        <div className="text-center animate-fade-in">
          <h1 className="display-3">Biography</h1>
          <p className="lead">The Life and Legacy of Rosalind Franklin</p>
        </div>
      </Section>

      <Section id="early-life" bgColor="background">
        <div className="row align-items-center mb-5">
           <div className="col-md-5 animate-fade-in delay-100">
             <div className="image-frame">
                 <img src="/images/young.png" alt="Young Rosalind" className="bio-img" />
             </div>
           </div>
           <div className="col-md-6 offset-md-1 animate-fade-in delay-200">
              <h2 className="section-title">Early Life & Education</h2>
              <p>
                 Born on July 25, 1920, in Notting Hill, London, Rosalind Elsie Franklin grew up in an affluent and influential British Jewish family. From early childhood, she showed exceptional scholastic abilities. 
              </p>
              <p>
                She attended St Paul's Girls' School, one of the few girls' schools in London that taught physics and chemistry. She excelled in science, Latin, and sports.
              </p>
              <div className="education-timeline mt-4">
                 <div className="timeline-item">
                    <h4>1938</h4>
                    <p>Enrolled at Newnham College, Cambridge</p>
                 </div>
                 <div className="timeline-item">
                    <h4>1941</h4>
                    <p>Awarded Second Class Honours in Finals (equivalent to a bachelor's degree)</p>
                 </div>
                  <div className="timeline-item">
                    <h4>1945</h4>
                    <p>Earned a Ph.D. from Cambridge University for her thesis on the physical chemistry of solid organic colloids (coal).</p>
                 </div>
              </div>
           </div>
        </div>
      </Section>

      <Section id="career" bgColor="tertiary">
        <div className="text-center mb-5 animate-fade-in">
          <h2 className="section-title">Career Path & Graph</h2>
          <p className="subtitle">Her journey through various prestigious institutions</p>
        </div>
        
        <div className="career-graph-container animate-fade-in delay-200">
           <div className="graph-line"></div>
           
           <div className="graph-node-wrapper left">
              <div className="graph-node">
                 <div className="node-dot"></div>
                 <div className="node-content">
                    <h3>BCURA (1942–1946)</h3>
                    <p>British Coal Utilisation Research Association. She studied the porosity of coal, work that was vital for the British war effort and formed the basis of her PhD thesis.</p>
                 </div>
              </div>
           </div>

           <div className="graph-node-wrapper right">
              <div className="graph-node">
                 <div className="node-dot"></div>
                 <div className="node-content">
                    <h3>Laboratoire Central (1947–1950)</h3>
                    <p>Laboratoire Central des Services Chimiques de l'État in Paris. Here she learned X-ray crystallography techniques under Jacques Mering, applying them to the study of coals and other carbonaceous materials.</p>
                 </div>
              </div>
           </div>

           <div className="graph-node-wrapper left">
              <div className="graph-node">
                 <div className="node-dot"></div>
                 <div className="node-content">
                    <h3>King's College London (1951–1953)</h3>
                    <p>Joined as a research associate. Her X-ray diffraction work here led to the discovery of the DNA double helix structure, capturing the famous "Photo 51".</p>
                 </div>
              </div>
           </div>

           <div className="graph-node-wrapper right">
              <div className="graph-node">
                 <div className="node-dot"></div>
                 <div className="node-content">
                    <h3>Birkbeck College (1953–1958)</h3>
                    <p>Recruited by J. D. Bernal. She led pioneering work on the molecular structures of viruses, notably the tobacco mosaic virus (TMV) and the polio virus.</p>
                 </div>
              </div>
           </div>
        </div>
      </Section>
    </div>
  );
};

export default Biography;
