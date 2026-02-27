import React from 'react';
import Section from '../../ui/Section/Section';
import './Gallery.css';

const Gallery = () => {
  const images = [
    {
       src: "/images/hero.png",
       alt: "Rosalind Franklin Portrait",
       caption: "Classic portrait, circa 1955."
    },
    {
       src: "/images/young.png",
       alt: "Young Rosalind Franklin",
       caption: "Early years."
    },
    {
       src: "/images/photo51.png",
       alt: "Photo 51",
       caption: "The famous Photo 51 showing DNA double helix structure."
    },
    {
       src: "/images/working.png",
       alt: "Rosalind Franklin Working",
       caption: "At work in the laboratory."
    },
    {
       src: "/images/dna.png",
       alt: "DNA Structure Diagram",
       caption: "Illustration of DNA double helix structure."
    },
    {
       src: "/images/tmv.png",
       alt: "TMV Structure",
       caption: "Tobacco Mosaic Virus structure determined by her team."
    }
  ];

  return (
    <div className="page-gallery">
       <Section id="gallery-hero" bgColor="tertiary" className="text-center">
          <h1 className="display-4 animate-fade-in">Gallery</h1>
          <p className="lead opacity-75 animate-fade-in delay-100">Images from the Archives</p>
       </Section>

       <Section id="gallery-grid" bgColor="background">
          <div className="container">
             <div className="gallery-masonry animate-fade-in delay-200">
                {images.map((img, index) => (
                  <div className="gallery-item" key={index}>
                     <div className="gallery-img-wrapper">
                        <img src={img.src} alt={img.alt} className="img-fluid" />
                        <div className="gallery-overlay">
                           <p className="gallery-caption">{img.caption}</p>
                        </div>
                     </div>
                  </div>
                ))}
             </div>
          </div>
       </Section>
    </div>
  );
};

export default Gallery;
