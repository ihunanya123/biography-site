import React from 'react';
import Section from '../../ui/Section/Section';
import './Works.css';

const Works = () => {  
  return (
    <div className="page-works">
      <Section id="works-hero" bgColor="primary" className="text-center">
        <h1 className="display-4 animate-fade-in">Selected Works & Publications</h1>
        <p className="lead opacity-75 animate-fade-in delay-100">Influential Papers, Books, and References</p>
      </Section>

      <Section id="publications" bgColor="background">
         <div className="container animate-fade-in delay-200">
            <h2 className="section-title text-center mb-5">Key Publications</h2>
            <div className="row g-4 justify-content-center">
               
               <div className="col-lg-10">
                  <div className="publication-card">
                     <div className="pub-number bg-secondary text-foreground">01</div>
                     <div className="pub-content">
                        <h3>Molecular Configuration in Sodium Thymonucleate</h3>
                        <p className="pub-authors">Rosalind E. Franklin and R.G. Gosling</p>
                        <p className="pub-journal">Nature. 171 (4356): 740–741. (April 1953)</p>
                        <p className="pub-desc">
                           The seminal paper publishing the X-ray diffraction data, including Photo 51, which strongly indicated the helical structure of DNA. Published in the same issue of Nature as Watson and Crick's model.
                        </p>
                     </div>
                  </div>
               </div>

               <div className="col-lg-10">
                  <div className="publication-card">
                     <div className="pub-number bg-tertiary text-foreground">02</div>
                     <div className="pub-content">
                        <h3>Evidence for 3-Dimensional Structure in RNA</h3>
                        <p className="pub-authors">Rosalind E. Franklin</p>
                        <p className="pub-journal">Nature. 175 (4462): 847–848. (May 1955)</p>
                        <p className="pub-desc">
                           Groundbreaking work demonstrating that RNA, like DNA, has a distinct three-dimensional structure, laying the groundwork for structural virology.
                        </p>
                     </div>
                  </div>
               </div>

               <div className="col-lg-10">
                  <div className="publication-card">
                     <div className="pub-number bg-primary text-foreground">03</div>
                     <div className="pub-content">
                        <h3>The structure of tobacco mosaic virus</h3>
                        <p className="pub-authors">Rosalind E. Franklin, A. Klug, J. T. Finch</p>
                        <p className="pub-journal">Birkbeck College / Various Journals (1950s)</p>
                        <p className="pub-desc">
                           A series of critical papers detailing the complex structure of TMV, proving the RNA is embedded deeply in the protein structure, rather than in a central hollow cavity.
                        </p>
                     </div>
                  </div>
               </div>

            </div>
         </div>
      </Section>

      <Section id="references" bgColor="tertiary">
         <div className="container animate-fade-in delay-300">
            <h2 className="section-title text-center mb-5">Recommended Books & Biographies</h2>
            <div className="row g-4">
               
               <div className="col-md-4">
                  <div className="book-card text-center h-100">
                     <div className="book-cover mb-3">
                        <img src="/images/book1.png" alt="Rosalind Franklin: The Dark Lady of DNA" className="img-fluid rounded shadow-sm" style={{maxHeight: '200px', objectFit: 'contain'}} />
                     </div>
                     <h4>Rosalind Franklin: The Dark Lady of DNA</h4>
                     <p className="text-muted small">by Brenda Maddox</p>
                     <p className="small">A comprehensive and definitive biography shedding light on her life and crucial role in the DNA discovery.</p>
                  </div>
               </div>

               <div className="col-md-4">
                  <div className="book-card text-center h-100">
                     <div className="book-cover mb-3">
                         <div className="placeholder-book bg-secondary d-flex align-items-center justify-content-center rounded shadow-sm" style={{height: '200px', width: '130px', margin: '0 auto'}}>
                            <span className="small text-muted p-2">My Sister Rosalind Franklin</span>
                         </div>
                     </div>
                     <h4>My Sister Rosalind Franklin</h4>
                     <p className="text-muted small">by Jenifer Glynn</p>
                     <p className="small">An intimate look at her life written by her sister, providing personal context beyond her scientific achievements.</p>
                  </div>
               </div>
               
               <div className="col-md-4">
                  <div className="book-card text-center h-100">
                     <div className="book-cover mb-3">
                        <img src="/images/book3.png" alt="The Double Helix" className="img-fluid rounded shadow-sm" style={{maxHeight: '200px', objectFit: 'contain'}} />
                     </div>
                     <h4>The Double Helix</h4>
                     <p className="text-muted small">by James D. Watson</p>
                     <p className="small">Provides historical context, though controversial for its initial portrayal of Franklin, which Watson later amended in epilogues.</p>
                  </div>
               </div>

            </div>
         </div>
      </Section>
    </div>
  );
};

export default Works;
