import React from 'react';
import SectionTitle from '../common/SectionTitle';
import { servicesData } from '../../data/servicesData';

const Services = () => {
  return (
    <section id="services" className="section">
      <div className="container">
        <SectionTitle icon="fa-cogs" title="Services" />
        <p className="section-subtitle">I specialize in cybersecurity , penetration testing , Digital Forensics , Bug Bounty Hunters and Web Developer.</p>
        <div className="services-grid">
          {servicesData.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon">
                <i className={service.icon}></i>
              </div>
              <h4>{service.title}</h4>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;