import React from 'react';
import Section from '../../ui/Section/Section';
import './Research.css';

const Research = () => {
  return (
    <div className="page-research">
      <Section id="research-hero" bgColor="primary" className="text-center">
        <div className="container animate-fade-in">
           <h1 className="display-4">The Discovery of DNA</h1>
           <p className="lead opacity-75">Unveiling the molecular structure of life itself.</p>
        </div>
      </Section>

      <Section id="photo-51">
         <div className="row align-items-center">
            <div className="col-lg-6 animate-fade-in delay-100">
               <h2 className="section-title">Photo 51</h2>
               <p className="research-lead">
                  "Photo 51" is an X-ray diffraction image of a paracrystalline gel composed of DNA fiber taken by Rosalind Franklin and her PhD student Raymond Gosling in May 1952.
               </p>
               <p>
                  This single photograph provided the crucial evidence indicating a double helix structure of DNA. The cross-like pattern of X-ray diffraction spots is a clear signature of a helical molecule.
               </p>
               <div className="research-highlight bg-tertiary mt-4 p-4 rounded">
                  <h4 className="mb-2">Key Findings from Photo 51:</h4>
                  <ul>
                     <li>DNA is a helix composed of two strands.</li>
                     <li>The phosphate backbone is located on the outside of the molecule.</li>
                     <li>The helix makes one complete turn every 34 angstroms.</li>
                  </ul>
               </div>
            </div>
            <div className="col-lg-5 offset-lg-1 mt-5 mt-lg-0 animate-fade-in delay-300">
               <div className="glass-card text-center">
                   <img 
                     src="/images/photo51.png" 
                     alt="Photo 51 - X-ray diffraction of DNA" 
                     className="img-fluid rounded mb-3"
                   />
                   <p className="caption text-muted small">
                      X-ray diffraction pattern of DNA (B-form), taken by Rosalind Franklin and Raymond Gosling at King's College London in 1952.
                   </p>
               </div>
            </div>
         </div>
      </Section>

      <Section id="tmv-research" bgColor="background">
          <div className="row flex-column-reverse flex-lg-row align-items-center">
             <div className="col-lg-5 animate-fade-in delay-200 mt-5 mt-lg-0">
                <div className="glass-card p-4">
                  <h3 className="mb-3 text-primary">Beyond DNA</h3>
                  <p className="mb-0">
                     While famous for DNA, Franklin considered her later work on the Tobacco Mosaic Virus (TMV) to be her greatest triumph. She proved that TMV's genetic material (RNA) was embedded in its inner wall rather than its central cavity.
                  </p>
                </div>
             </div>
             <div className="col-lg-6 offset-lg-1 animate-fade-in delay-100">
                 <h2 className="section-title">Virus Structure</h2>
                 <p>
                    After leaving King's College for Birkbeck College, she directed her expertise in X-ray crystallography to the study of viruses. 
                 </p>
                 <p>
                    Her team produced the first fine details of the structure of the TMV virus, determining the locations of its RNA and protein subunits. This work laid the foundation for the field of structural virology. 
                 </p>
                 <p>
                    Her research extended to the polio virus, though she passed away before its completion. Her colleague Aaron Klug continued this work, eventually winning the Nobel Prize in Chemistry in 1982, building upon the foundation she laid.
                 </p>
             </div>
          </div>
      </Section>
    </div>
  );
};

export default Research;
