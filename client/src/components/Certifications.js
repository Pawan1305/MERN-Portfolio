import React from 'react';
import { certifications } from '../data/portfolioData';
import useScrollReveal from '../hooks/useScrollReveal';

const Certifications = () => {
  const headerRef = useScrollReveal();
  const gridRef   = useScrollReveal();

  return (
    <section id="certifications" className="certifications">
      <div className="container">

        <div className="section-header reveal" ref={headerRef}>
          <p className="section-tag">Credentials</p>
          <h2 className="section-title">
            Certifications &amp; <span className="gradient-text">Achievements</span>
          </h2>
          <div className="divider" />
        </div>

        <div className="certs-grid stagger" ref={gridRef}>
          {certifications.map((cert) => (
            <div className="cert-card reveal" key={cert.title}>
              <div className="cert-icon-box">{cert.icon}</div>
              <div className="cert-info">
                <div className="cert-title">{cert.title}</div>
                <div className="cert-issuer">{cert.issuer}</div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Certifications;
