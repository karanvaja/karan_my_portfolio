import React from 'react';
import SectionTitle from '../common/SectionTitle';

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionTitle icon="fa-user-astronaut" title="About Me" />
        <div className="about-content">
          <div className="about-text">
            <p className="about-description">
              I'm <span className="highlight">Vaja Karan</span>, a Cybersecurity Specialist with expertise in 
              penetration testing, bug bounty hunting, VAPT Analyst, Ethical Hacking, digital forensics, 
              and Frontend Web Development.
            </p>
            <p className="about-description">
              I am a BCA graduate and aspiring cybersecurity analyst with hands-on training in VAPT, 
              Ethical Hacking, and SOC operations. I combine academic knowledge with relentless practical 
              experience—ranked in the <span className="highlight">Top 6% on TryHackMe, with 70+ rooms completed. </span>
              Proficient in tools like Nmap, Burp Suite, Wireshark, and Metasploit, I am passionate about 
              finding vulnerabilities and building stronger defenses. I am eager to launch my career as a 
              Junior VAPT or SOC L1 Analyst.
            </p>
            <p className="about-description">
              I specialize in creating responsive and modern web applications using HTML, CSS, JavaScript, 
              Bootstrap, and React.js.
            </p>

            {/* Education Section */}
            <div className="about-education">
              <h4 className="education-title">
                <i className="fas fa-graduation-cap"></i> <h1>Education</h1>
              </h4>
              <p className="education-text">
                <span className="highlight">Bachelor of Computer Application (BCA)</span> • 
                Shri K.M. Savjani & Smt. K.K. Savjani BBA/BCA College, 2023-2026
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;