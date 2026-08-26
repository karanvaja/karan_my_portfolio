import React from 'react';
import SectionTitle from '../common/SectionTitle';
import CertCard from '../common/CertCard';
import { certificationsData } from '../../data/certificationsData';

const Certifications = () => {
  return (
    <section id="certifications" className="section">
      <div className="container">
        <SectionTitle icon="fa-certificate" title="Certifications & Training" />
        <p className="section-subtitle">Industry-recognized certifications demonstrating expertise in cybersecurity</p>
        <div className="cert-grid">
          {certificationsData.map((cert, index) => (
            <CertCard key={index} {...cert} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;