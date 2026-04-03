import React from 'react';
import { skills } from '../data/portfolioData';
import useScrollReveal from '../hooks/useScrollReveal';

const SkillCard = ({ skill, delay }) => {
  const ref = useScrollReveal();
  return (
    <div
      className="skill-card reveal"
      ref={ref}
      style={{ transitionDelay: `${delay}s` }}
    >
      <div className="skill-card-header">
        <div className="skill-icon">{skill.icon}</div>
        <h3 className="skill-cat-title">{skill.category}</h3>
      </div>
      <div className="skill-pills">
        {skill.items.map((item) => (
          <span className="skill-pill" key={item}>{item}</span>
        ))}
      </div>
    </div>
  );
};

const Skills = () => {
  const headerRef = useScrollReveal();

  return (
    <section id="skills" className="skills">
      <div className="container">

        <div className="section-header reveal" ref={headerRef}>
          <p className="section-tag">Technical Expertise</p>
          <h2 className="section-title">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="section-subtitle">
            A curated toolkit built through 2+ years of production engineering —
            from frontend polish to backend architecture and DevOps.
          </p>
          <div className="divider" />
        </div>

        <div className="skills-grid">
          {skills.map((skill, i) => (
            <SkillCard key={skill.category} skill={skill} delay={i * 0.08} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
