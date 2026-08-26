import React from 'react';

const SectionTitle = ({ icon, title }) => {
  return (
    <div className="section-title">
      <i className={`fas ${icon}`}></i>
      <h2>{title}</h2>
    </div>
  );
};

export default SectionTitle;