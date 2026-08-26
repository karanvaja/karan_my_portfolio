import React from 'react';

const SkillCard = ({ icon, name }) => {
  return (
    <div className="skill-card">
      <i className={`fas ${icon}`}></i>
      <span>{name}</span>
    </div>
  );
};

export default SkillCard;