import React, { useState, useEffect } from 'react';
import './index.css';

import Navbar          from './components/Navbar';
import Hero            from './components/Hero';
import About           from './components/About';
import Skills          from './components/Skills';
import Experience      from './components/Experience';
import Projects        from './components/Projects';
import Education       from './components/Education';
import Certifications  from './components/Certifications';
import Contact         from './components/Contact';
import Footer          from './components/Footer';

/* ── Loader splash ───────────────────────────────────────── */
function Loader() {
  return (
    <div className="loader">
      <div className="loader-content">
        <div className="loader-logo">P</div>
        <div className="loader-track">
          <div className="loader-fill" />
        </div>
        <p className="loader-label">Loading Portfolio...</p>
      </div>
    </div>
  );
}

/* ── App ─────────────────────────────────────────────────── */
function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="App">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Certifications />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
