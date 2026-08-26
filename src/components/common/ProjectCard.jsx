import React, { useState } from 'react';

const ProjectCard = ({ title, company, year, description, technologies, tools, features, category, image, github, live, programmingLanguages,
  frameworks,
  libraries,
  deployment }) => {
  const [imgError, setImgError] = useState(false);
  
  // ✅ Custom image URL pattern (fallback if image is not provided)
  const customImageUrl = image || `https://6a8d4a67aeeb5e92d6b65c91.imgix.net/sandbox/${title.toLowerCase().replace(/ /g, '-')}.png`;
  
  // ✅ Placeholder if image fails to load
  const placeholderImage = `https://via.placeholder.com/800x500/0b0d15/2affb6?text=${encodeURIComponent(title)}`;
  
  // ✅ Use custom image or fallback
  const imageSrc = imgError ? placeholderImage : (image || customImageUrl);

  return (
    <div className="project-card">
      {/* ✅ Always show image if image prop exists */}
      {image && (
        <div className="project-image">
          <img 
            src={imageSrc} 
            alt={title} 
            loading="lazy"
            onError={() => setImgError(true)}
          />
          <div className="project-image-overlay">
            <span className="category-badge">{category || 'General'}</span>
          </div>
        </div>
      )}
      
      <div className="project-content">
        <div className="project-header">
          <h4>{title}</h4>
          {!image && (
            <span className="category-badge">{category || 'General'}</span>
          )}
        </div>
        
        <div className="project-meta">
          <span className="company-name">{company || 'Freelance'}</span>
          <span className="year">{year || '2024'}</span>
        </div>
        
        <p className="project-description">{description}</p>
        
        {features && features.length > 0 && (
          <div className="project-features">
            <ul>
              {features.map((feature, idx) => (
                <li key={idx}>
                  <i className="fas fa-check-circle"></i> {feature}
                </li>
              ))}
            </ul>
          </div>
        )}
        
        {technologies && technologies.length > 0 && (
          <div className="project-tags">
            {technologies.map((tech, idx) => (
              <span key={idx}>{tech}</span>
            ))}
          </div>
        )}
        
        {tools && tools.length > 0 && (
          <div className="project-tools">
            <small>Tools: {tools.join(' · ')}</small>
          </div>
        )}
          {/* ✅ GitHub & Live Demo Buttons */}
        <div className="project-links">
          {github && (
            <a 
              href={github} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="project-btn github-btn"
            >
              <i className="fab fa-github"></i> GitHub
            </a>
          )}
          {live && (
            <a 
              href={live} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="project-btn live-btn"
            >
              <i className="fas fa-external-link-alt"></i> Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;