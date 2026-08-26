// src/components/sections/Experience.jsx
import React from 'react';
import SectionTitle from '../common/SectionTitle';
import { experienceData } from '../../data/experienceData';

const Experience = () => {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionTitle icon="fa-briefcase" title="Experience" />
        <p className="section-subtitle">
          My professional journey in cybersecurity and web development
        </p>
        <div className="experience-timeline">
          {experienceData.map((exp) => (
            <div className="experience-item" key={exp.id}>
              <div className="experience-header">
                <div className="exp-left">
                  <h4>{exp.position}</h4>
                  <span className="exp-company">{exp.company}</span>
                  {exp.location && (
                    <span className="exp-location">
                      <i className="fas fa-map-pin"></i> {exp.location}
                    </span>
                  )}
                </div>
                <span className="exp-period">{exp.period}</span>
              </div>
              
              {exp.description && (
                <p className="exp-description">{exp.description}</p>
              )}
              
              {exp.responsibilities && exp.responsibilities.length > 0 && (
                <ul className="exp-responsibilities">
                  {exp.responsibilities.map((resp, idx) => (
                    <li key={idx}>{resp}</li>
                  ))}
                </ul>
              )}
              
              {exp.skills && exp.skills.length > 0 && (
                <div className="exp-skills">
                  <strong>Technologies:</strong>
                  <div className="skill-tags">
                    {exp.skills.map((skill, idx) => (
                      <span key={idx} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;