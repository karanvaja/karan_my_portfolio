import React, { useState } from 'react';
import SectionTitle from '../common/SectionTitle';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailtoLink = `mailto:vajakaran95@gmail.com?subject=Message from ${formData.name}&body=${formData.message}%0A%0AFrom: ${formData.email}`;
    window.location.href = mailtoLink;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionTitle icon="fa-paper-plane" title="Let's Connect" />
        <div className="contact-wrap">
          <div className="contact-left">
            <h3>Ready to enhance your <span className="highlight">cybersecurity</span>?</h3>
            <p className="contact-description">
             Let's Work Together Feel free to send me a message for any project or collaboration.
            </p>
            <div className="contact-item">
              <i className="fas fa-envelope"></i>
              <span>vajakaran95@gmail.com</span>
            </div>
            <div className="contact-item">
              <i className="fas fa-phone"></i>
              <span>+91 9724427396</span>
            </div>
            <div className="contact-item">
              <i className="fas fa-map-pin"></i>
              <span>Cyber Security </span>
            </div>
            <a 
              href="https://wa.me/919724427396?text=Hello%20karan%2C%20I%20need%20cybersecurity%20" 
              target="_blank" 
              className="whatsapp-btn"
            >
              <i className="fab fa-whatsapp"></i> Book a Meeting · WhatsApp
            </a>
          </div>
          <div className="contact-right">
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Full Name *"
                required
                onChange={handleChange}
              />
              <input
                type="email"
                name="email"
                placeholder="Email Address *"
                required
                onChange={handleChange}
              />
              <textarea
                name="message"
                placeholder="Your Message *"
                required
                onChange={handleChange}
              ></textarea>
              <button type="submit" className="btn-primary submit-btn">
                <i className="fas fa-paper-plane"></i> Send Message
              </button>
            </form>
            <p className="email-note">
              <i className="fas fa-info-circle"></i> Message opens in your default email 
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;