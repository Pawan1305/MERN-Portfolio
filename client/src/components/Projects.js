import React, { useState } from 'react';
import { FiExternalLink } from 'react-icons/fi';
import { projects } from '../data/portfolioData';
import useScrollReveal from '../hooks/useScrollReveal';

const FILTERS = ['All', 'Enterprise', 'AI / Security', 'Full Stack', 'Web'];

const ProjectCard = ({ project, delay }) => {
  const ref = useScrollReveal();

  return (
    <div
      className="project-card reveal"
      ref={ref}
      style={{ transitionDelay: `${delay}s` }}
    >
      <div className="project-top">
        <div className="project-icon-box">{project.icon}</div>
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="project-ext-link"
          aria-label={`Open ${project.title}`}
        >
          <FiExternalLink />
        </a>
      </div>

      <div>
        <div className="project-title">{project.title}</div>
        <div className="project-category-badge">{project.category} · {project.year}</div>
      </div>

      <p className="project-desc">{project.description}</p>

      <div className="project-highlights">
        {project.highlights.map((h) => (
          <span className="highlight-chip" key={h}>{h}</span>
        ))}
      </div>

      <div className="project-tech">
        {project.tech.map((t) => (
          <span className="tech-tag" key={t}>{t}</span>
        ))}
      </div>
    </div>
  );
};

const Projects = () => {
  const headerRef = useScrollReveal();
  const [active, setActive] = useState('All');

  const filtered =
    active === 'All' ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="projects">
      <div className="container">

        <div className="section-header reveal" ref={headerRef}>
          <p className="section-tag">Selected Work</p>
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle">
            Production-grade applications handling real-world scale, security, and
            performance demands.
          </p>
          <div className="divider" />
        </div>

        <div className="projects-filter">
          {FILTERS.map((f) => (
            <button
              key={f}
              className={`filter-btn${active === f ? ' active' : ''}`}
              onClick={() => setActive(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filtered.map((p, i) => (
            <ProjectCard key={p.id} project={p} delay={i * 0.1} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
