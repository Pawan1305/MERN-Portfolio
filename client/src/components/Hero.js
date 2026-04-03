import React, { useEffect, useRef, useState } from 'react';
import { FiGithub, FiLinkedin, FiMail, FiGlobe } from 'react-icons/fi';
import { personalInfo, stats } from '../data/portfolioData';

const ROLES = [
  'Full Stack Developer',
  'Backend Engineer',
  'MERN Stack Expert',
  'AI Integration Specialist',
];

/* ─── Particle canvas ─────────────────────────────────────── */
function ParticleCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const particles = Array.from({ length: 70 }, () => ({
      x:  Math.random() * canvas.width,
      y:  Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r:  Math.random() * 1.8 + 0.8,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width)  p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(6,182,212,0.45)';
        ctx.fill();
      });

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx   = particles[i].x - particles[j].x;
          const dy   = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(6,182,212,${0.12 * (1 - dist / 130)})`;
            ctx.lineWidth   = 0.8;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-canvas" />;
}

/* ─── Hero ────────────────────────────────────────────────── */
const Hero = () => {
  const [text,        setText]        = useState('');
  const [roleIdx,     setRoleIdx]     = useState(0);
  const [isDeleting,  setIsDeleting]  = useState(false);

  useEffect(() => {
    const current = ROLES[roleIdx];
    const speed   = isDeleting ? 45 : 95;

    const id = setTimeout(() => {
      if (!isDeleting) {
        const next = current.substring(0, text.length + 1);
        setText(next);
        if (next === current) setTimeout(() => setIsDeleting(true), 1800);
      } else {
        const next = current.substring(0, text.length - 1);
        setText(next);
        if (next === '') {
          setIsDeleting(false);
          setRoleIdx((prev) => (prev + 1) % ROLES.length);
        }
      }
    }, speed);

    return () => clearTimeout(id);
  }, [text, isDeleting, roleIdx]);

  const smooth = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero">
      <ParticleCanvas />
      <div className="hero-overlay" />

      <div className="container">
        <div className="hero-content">

          <p className="hero-greeting">Hello, World! 👋</p>

          <h1 className="hero-name">
            I'm <span className="gradient-text">Pawan</span>
          </h1>

          <div className="hero-role-row">
            <span className="hero-role-prefix">A&nbsp;</span>
            <span className="hero-role-typed">{text}</span>
          </div>

          <p className="hero-desc">
            Passionate Full Stack Developer specializing in scalable MERN applications,
            AI integration, and cybersecurity platforms. Currently building enterprise
            solutions at <strong>EC-Council</strong> serving{' '}
            <strong>100K+ concurrent users</strong>.
          </p>

          <div className="hero-cta">
            <button className="btn btn-primary" onClick={() => smooth('projects')}>
              View My Work
            </button>
            <button className="btn btn-outline" onClick={() => smooth('contact')}>
              Get In Touch
            </button>
          </div>

          <div className="hero-stats-row">
            {stats.map((s) => (
              <div className="hero-stat" key={s.label}>
                <span className="hero-stat-num">{s.number}</span>
                <span className="hero-stat-lbl">{s.label}</span>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* Social sidebar */}
      <div className="hero-social-sidebar">
        <a href={personalInfo.github}    target="_blank" rel="noopener noreferrer" aria-label="GitHub">    <FiGithub   /></a>
        <a href={personalInfo.linkedin}  target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"> <FiLinkedin /></a>
        <a href={`mailto:${personalInfo.email}`}                                   aria-label="Email">    <FiMail     /></a>
        <a href={personalInfo.portfolio} target="_blank" rel="noopener noreferrer" aria-label="Portfolio"><FiGlobe    /></a>
      </div>

      {/* Scroll cue */}
      <div className="hero-scroll-cue">
        <span>Scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
};

export default Hero;
