import React from 'react';
import { FiGithub, FiLinkedin, FiMail, FiGlobe, FiHeart } from 'react-icons/fi';
import { personalInfo } from '../data/portfolioData';

const Footer = () => {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="footer">
      <div className="container footer-inner">

        <div
          className="footer-logo"
          onClick={scrollTop}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && scrollTop()}
        >
          &lt;Pawan /&gt;
        </div>

        <p className="footer-copy">
          Designed &amp; Built with <FiHeart style={{ display:'inline', verticalAlign:'middle', color:'var(--primary)' }} /> by{' '}
          <span>Pawan</span> · {new Date().getFullYear()}
        </p>

        <div className="footer-socials">
          <a href={personalInfo.github}    target="_blank" rel="noopener noreferrer" aria-label="GitHub">    <FiGithub   /></a>
          <a href={personalInfo.linkedin}  target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"> <FiLinkedin /></a>
          <a href={`mailto:${personalInfo.email}`}                                   aria-label="Email">    <FiMail     /></a>
          <a href={personalInfo.portfolio} target="_blank" rel="noopener noreferrer" aria-label="Portfolio"><FiGlobe    /></a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
