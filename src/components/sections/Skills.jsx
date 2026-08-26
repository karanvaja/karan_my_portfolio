import React from 'react';
import SectionTitle from '../common/SectionTitle';
import SkillCard from '../common/SkillCard';
import { skillsData } from '../../data/skillsData';

const Skills = () => {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionTitle icon="fa-microchip" title="Skills & Expertise" />
        <div className="skills-grid">
          {skillsData.map((skill, index) => (
            <SkillCard key={index} icon={skill.icon} name={skill.name} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;