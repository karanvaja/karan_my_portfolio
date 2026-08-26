import React, { useState } from 'react';
import SectionTitle from '../common/SectionTitle';
import ProjectCard from '../common/ProjectCard';
import { projectsData, getAllCategories } from '../../data/projectsData';

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', ...getAllCategories()];
  
  // Category display names with icons
  const categoryDisplayNames = {
    'All': '🚀 All Projects',
    'AI/ML': '🤖 AI/ML',
    'Security Tools': '🔒 Security Tools',
    'Web Development': '💻 Web Development'
  };
  
  const filteredProjects = filter === 'All' 
    ? projectsData 
    : projectsData.filter(p => p.category === filter);

     // Count projects per category
  const getCategoryCount = (category) => {
    if (category === 'All') return projectsData.length;
    return projectsData.filter(p => p.category === category).length;
  };

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionTitle icon="fa-code-branch" title="Projects & Achievements" />
        <p className="section-subtitle">Real-world security assessments, penetration testing, and web development projects</p>
        
        {/* Filter Buttons */}
        <div className="filter-buttons">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              className={`filter-btn ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {categoryDisplayNames[cat] || cat}
            </button>
          ))}
        </div>
        
        {/* Project Grid */}
        <div className="project-grid">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project) => (
              <ProjectCard key={project.id} {...project} />
            ))
          ) : (
            <div className="no-projects">
              <i className="fas fa-folder-open"></i>
              <p>No projects found in this category</p>
            </div>
          )}
        </div>
        
        {/* Project Stats */}
        <div className="project-stats">
          <span>📊 Total Projects: <strong>{projectsData.length}</strong></span>
          <span>📂 Categories: <strong>{categories.length - 1}</strong></span>
          <span>👁️ Showing: <strong>{filteredProjects.length}</strong></span>
        </div>
      </div>
    </section>
  );
};

export default Projects;