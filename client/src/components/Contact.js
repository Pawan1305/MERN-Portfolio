import React, { useState } from 'react';
import axios from 'axios';
import { FiMail, FiPhone, FiMapPin, FiLinkedin, FiGithub, FiSend, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import { personalInfo } from '../data/portfolioData';
import useScrollReveal from '../hooks/useScrollReveal';

const INIT = { name: '', email: '', subject: '', message: '' };

const Contact = () => {
  const headerRef = useScrollReveal();
  const leftRef   = useScrollReveal();
  const rightRef  = useScrollReveal();

  const [form,    setForm]    = useState(INIT);
  const [status,  setStatus]  = useState(null); // null | 'loading' | 'success' | 'error'
  const [errMsg,  setErrMsg]  = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    setErrMsg('');

    try {
      await axios.post('/api/contact', form, { timeout: 10000 });
      setStatus('success');
      setForm(INIT);
    } catch (err) {
      setStatus('error');
      setErrMsg(
        err.response?.data?.error || 'Something went wrong. Please try again.'
      );
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="container">

        <div className="section-header reveal" ref={headerRef}>
          <p className="section-tag">Get In Touch</p>
          <h2 className="section-title">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p className="section-subtitle">
            Have a project in mind or want to discuss opportunities? I'd love to hear
            from you — I usually respond within 24 hours.
          </p>
          <div className="divider" />
        </div>

        <div className="contact-grid">

          {/* Info */}
          <div className="contact-info-col reveal-left" ref={leftRef}>
            <h3>Let's build something great together</h3>
            <p>
              I'm currently open to full-time roles, freelance projects, and
              interesting collaborations. Feel free to reach out!
            </p>

            <div className="contact-items">
              <div className="contact-item">
                <div className="c-icon"><FiMail /></div>
                <div>
                  <span className="c-label">Email</span>
                  <span className="c-value">
                    <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
                  </span>
                </div>
              </div>
              <div className="contact-item">
                <div className="c-icon"><FiPhone /></div>
                <div>
                  <span className="c-label">Phone</span>
                  <span className="c-value">
                    <a href={`tel:${personalInfo.phone}`}>{personalInfo.phone}</a>
                  </span>
                </div>
              </div>
              <div className="contact-item">
                <div className="c-icon"><FiMapPin /></div>
                <div>
                  <span className="c-label">Location</span>
                  <span className="c-value">{personalInfo.location}</span>
                </div>
              </div>
              <div className="contact-item">
                <div className="c-icon"><FiLinkedin /></div>
                <div>
                  <span className="c-label">LinkedIn</span>
                  <span className="c-value">
                    <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">
                      linkedin.com/in/pawan1305
                    </a>
                  </span>
                </div>
              </div>
              <div className="contact-item">
                <div className="c-icon"><FiGithub /></div>
                <div>
                  <span className="c-label">GitHub</span>
                  <span className="c-value">
                    <a href={personalInfo.github} target="_blank" rel="noopener noreferrer">
                      github.com/Pawan1305
                    </a>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="contact-form-box reveal-right" ref={rightRef}>
            <form onSubmit={handleSubmit} noValidate>

              <div className="form-row-2">
                <div className="form-group">
                  <label className="form-label" htmlFor="name">Your Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    className="form-input"
                    placeholder="John Doe"
                    value={form.name}
                    onChange={handleChange}
                    required
                    maxLength={100}
                    autoComplete="name"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="form-input"
                    placeholder="john@company.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                    maxLength={200}
                    autoComplete="email"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="subject">Subject</label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  className="form-input"
                  placeholder="Job Opportunity / Project Discussion"
                  value={form.subject}
                  onChange={handleChange}
                  required
                  maxLength={200}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  className="form-textarea"
                  placeholder="Tell me about your project or opportunity..."
                  value={form.message}
                  onChange={handleChange}
                  required
                  maxLength={2000}
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary form-submit"
                disabled={status === 'loading'}
              >
                {status === 'loading' ? (
                  'Sending…'
                ) : (
                  <><FiSend /> Send Message</>
                )}
              </button>

              {status === 'success' && (
                <div className="form-message success">
                  <FiCheckCircle /> Message sent! I'll get back to you soon.
                </div>
              )}
              {status === 'error' && (
                <div className="form-message error">
                  <FiAlertCircle /> {errMsg}
                </div>
              )}

            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
