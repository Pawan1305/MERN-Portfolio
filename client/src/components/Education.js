import React from 'react';
import { FiCalendar, FiMapPin } from 'react-icons/fi';
import { education } from '../data/portfolioData';
import useScrollReveal from '../hooks/useScrollReveal';

const Education = () => {
  const headerRef = useScrollReveal();
  const cardRef   = useScrollReveal();

  return (
    <section id="education" className="education">
      <div className="container">

        <div className="section-header reveal" ref={headerRef}>
          <p className="section-tag">Academic Background</p>
          <h2 className="section-title">
            My <span className="gradient-text">Education</span>
          </h2>
          <div className="divider" />
        </div>

        {education.map((edu) => (
          <div className="edu-card reveal" ref={cardRef} key={edu.degree}>
            <span className="edu-icon">{edu.icon}</span>
            <div className="edu-grade-pill">🏅 Grade: {edu.grade}</div>
            <h3 className="edu-degree">{edu.degree}</h3>
            <p className="edu-university">{edu.university}</p>
            <div className="edu-details">
              <span className="edu-detail-item">
                <FiCalendar /> {edu.duration}
              </span>
              <span className="edu-detail-item">
                <FiMapPin /> {edu.location}
              </span>
            </div>
          </div>
        ))}

      </div>
    </section>
  );
};

export default Education;
