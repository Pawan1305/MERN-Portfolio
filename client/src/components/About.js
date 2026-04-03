import React from 'react';
import { FiGithub, FiLinkedin } from 'react-icons/fi';
import { personalInfo } from '../data/portfolioData';
import useScrollReveal from '../hooks/useScrollReveal';

const About = () => {
  const leftRef  = useScrollReveal();
  const rightRef = useScrollReveal();

  return (
    <section id="about" className="about">
      <div className="container">

        <div className="section-header">
          <p className="section-tag">About Me</p>
          <h2 className="section-title">
            Who I <span className="gradient-text">Am</span>
          </h2>
          <div className="divider" />
        </div>

        <div className="about-grid">

          {/* Visual */}
          <div className="about-visual reveal-left" ref={leftRef}>
            <div className="about-avatar-wrap">
              <div className="about-avatar">P</div>
              <div className="about-ring" />
              <div className="about-badge">
                <div className="num">2+</div>
                <div className="lbl">Yrs Exp</div>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="about-text reveal-right" ref={rightRef}>
            <p className="section-tag">Full Stack Developer</p>
            <h3 className="section-title" style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.2rem)' }}>
              Building scalable solutions that
              <span className="gradient-text"> matter</span>
            </h3>

            <p>{personalInfo.about1}</p>
            <p>{personalInfo.about2}</p>

            <div className="about-meta">
              <div className="meta-item">
                <span className="meta-label">Email</span>
                <span className="meta-value">
                  <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
                </span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Phone</span>
                <span className="meta-value">
                  <a href={`tel:${personalInfo.phone}`}>{personalInfo.phone}</a>
                </span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Location</span>
                <span className="meta-value">{personalInfo.location}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Status</span>
                <span className="meta-value" style={{ color: 'var(--success)' }}>
                  ● Open to Opportunities
                </span>
              </div>
            </div>

            <div className="about-actions">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                <FiGithub /> GitHub
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <FiLinkedin /> LinkedIn
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
