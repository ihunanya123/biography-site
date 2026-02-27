import React from 'react';
import { GraduationCap, Trophy, School, Medal } from 'lucide-react';
import Section from '../../ui/Section/Section';
import './Awards.css';

const Awards = () => {
  return (
    <div className="page-awards">
      <Section id="awards-hero" bgColor="secondary" className="text-center">
        <h1 className="display-4 animate-fade-in">Awards & Honors</h1>
        <p className="lead opacity-75 animate-fade-in delay-100">Recognition for Her Crucial Science Contributions</p>
      </Section>

      <Section id="honors" bgColor="background">
         <div className="container">
            <div className="row g-4">
               <div className="col-md-6 animate-fade-in delay-100">
                  <div className="award-card h-100">
                     <div className="award-icon bg-primary">
                        <GraduationCap size={24} />
                     </div>
                     <h3>Cambridge Ph.D.</h3>
                     <p className="text-muted small mb-2">1945</p>
                     <p>
                        Earned her Ph.D. in Physical Chemistry from the University of Cambridge, recognizing her critical research on the micro-structures of carbon and coal.
                     </p>
                  </div>
               </div>

               <div className="col-md-6 animate-fade-in delay-200">
                  <div className="award-card h-100">
                     <div className="award-icon bg-tertiary">
                        <Trophy size={24} />
                     </div>
                     <h3>Posthumous Recognition</h3>
                     <p className="text-muted small mb-2">Late 20th Century onwards</p>
                     <p>
                        Although not awarded the Nobel Prize (which is generally not given posthumously), her contributions became widely celebrated and recognized across the scientific community.
                     </p>
                  </div>
               </div>

               <div className="col-md-6 animate-fade-in delay-300">
                  <div className="award-card h-100">
                     <div className="award-icon bg-secondary">
                        <School size={24} />
                     </div>
                     <h3>Rosalind Franklin University</h3>
                     <p className="text-muted small mb-2">2004</p>
                     <p>
                        The Chicago Medical School was renamed 'Rosalind Franklin University of Medicine and Science' in her honor, the first medical institution in the U.S. to recognize a female scientist in this manner.
                     </p>
                  </div>
               </div>
               
               <div className="col-md-6 animate-fade-in delay-400">
                  <div className="award-card h-100">
                     <div className="award-icon bg-primary">
                        <Medal size={24} />
                     </div>
                     <h3>Various Fellowships</h3>
                     <p className="text-muted small mb-2">1940s - 1950s</p>
                     <p>
                         She was awarded multiple prestigious fellowships during her career, including the Turner & Newall Fellowship at King's College and a fellowship with the Agricultural Research Council at Birkbeck.
                     </p>
                  </div>
               </div>
            </div>
            
            <div className="col-12 mt-5 animate-fade-in delay-500">
               <div className="alert alert-primary bg-primary bg-opacity-10 border-primary border-opacity-25" role="alert">
                  <h4 className="alert-heading">The Nobel Prize Omission</h4>
                  <p>
                     James Watson, Francis Crick, and Maurice Wilkins shared the Nobel Prize in Physiology or Medicine in 1962 for the discovery of the DNA structure. Franklin had died four years earlier. While Nobel rules generally prohibit posthumous awards, her foundational role through 'Photo 51' and precise calculations was undeniable. Her critical impact is now recognized as pivotal to the double helix discovery.
                  </p>
               </div>
            </div>
         </div>
      </Section>
    </div>
  );
};

export default Awards;
