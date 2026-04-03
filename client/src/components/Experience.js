import React from 'react';
import { experiences } from '../data/portfolioData';
import useScrollReveal from '../hooks/useScrollReveal';

const TimelineItem = ({ exp, delay }) => {
  const ref = useScrollReveal();

  return (
    <div
      className="tl-item reveal"
      ref={ref}
      style={{ transitionDelay: `${delay}s` }}
    >
      <div className="tl-dot" />

      <div className="tl-card">
        <div className="tl-header">

          <div className="tl-company-row">
            <div
              className="tl-logo"
              style={{ background: `linear-gradient(135deg, ${exp.color}, ${exp.color}99)` }}
            >
              {exp.initials}
            </div>
            <div>
              <div className="tl-company-name">{exp.company}</div>
              <div className="tl-role">{exp.role}</div>
            </div>
          </div>

          <div className="tl-meta">
            <span className="tl-duration">{exp.duration}</span>
            <span className="tl-location">{exp.location}</span>
            <span className="tl-badge">{exp.type}</span>
          </div>

        </div>

        <ul className="tl-points">
          {exp.points.map((pt, i) => (
            <li key={i} dangerouslySetInnerHTML={{ __html: pt }} />
          ))}
        </ul>
      </div>
    </div>
  );
};

const Experience = () => {
  const headerRef = useScrollReveal();

  return (
    <section id="experience" className="experience">
      <div className="container">

        <div className="section-header reveal" ref={headerRef}>
          <p className="section-tag">Work History</p>
          <h2 className="section-title">
            My <span className="gradient-text">Experience</span>
          </h2>
          <p className="section-subtitle">
            Building production systems at scale — from cybersecurity platforms to
            AI-driven threat intelligence, across enterprise and startup environments.
          </p>
          <div className="divider" />
        </div>

        <div className="timeline">
          {experiences.map((exp, i) => (
            <TimelineItem key={exp.id} exp={exp} delay={i * 0.12} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Experience;
