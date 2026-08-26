import React from 'react';
import profileImg from '../../assets/images/karan.png';
import StatItem from '../common/StatItem';
import Button from '../common/Button';
import { statsData } from '../../data/statsData';

const Hero = () => {
   // ✅ Function to handle resume download
  const handleResumeDownload = () => {
    // Create a link element
    const link = document.createElement('a');
    link.href = '/cybersecurity.pdf'; // Path to your resume file in public folder
    link.download = 'Vaja_Karan_Resume.pdf'; // Download with this name
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

  };
   // ✅ Function to scroll to projects section
  const scrollToProjects = () => {
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero-matrix">
      <div className="container hero">
        <div className="hero-content">
          {/* <div className="hero-badge">
            <i className="fas fa-shield-halved"></i> Cyber Security
          </div> */}
          <h1>
            <span className="glitch-text">Cyber Security</span><br />
            <span className="highlight">SOC Operations</span> · Ethical Hacker
          </h1>
            <div className="hero-badge">
            <i className="fas fa-shield-halved"></i> Cybersecurity Professional
          </div>
          {/* <p className="hero-description">
            Securing digital landscapes, one vulnerability at a time.
          </p> */}
           <div className="hero-buttons">
            {/* ✅ Resume Button - Downloads PDF */}
            <button onClick={handleResumeDownload} className="btn-primary">
              <i className="fas fa-file-alt"></i> Resume
            </button>
            
            {/* ✅ View Projects Button - Scrolls to Projects */}
            <button onClick={scrollToProjects} className="btn-primary">
              <i className="fas fa-eye"></i> View Projects
            </button>
          </div>
          
          {/* <div className="hero-stats">
            {statsData.map((stat, index) => (
              <StatItem key={index} number={stat.number} label={stat.label} />
            ))}
          </div> */}
        </div>
        <div className="hero-avatar">
          <img src={profileImg} alt="Akshar Sudra" />
          <div className="avatar-badge">
            <i className="fas fa-shield-halved"></i>  VAPT  Analyst
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;