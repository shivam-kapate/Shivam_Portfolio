import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Mail, ArrowRight, Eye } from 'lucide-react';
import { DynamicGlassIsland } from './components/DynamicGlassIsland';
import { HologramCanvas } from './components/HologramCanvas';
import { SectionWrapper } from './components/SectionWrapper';
import { LinkedInFeed } from './components/LinkedInFeed';
import { Systems, Skills } from './components/HardwareWidgets';
import { Certificates } from './components/Certificates';
import { TerminalConsole } from './components/TerminalConsole';

const SECTION_IDS = ['home', 'timeline', 'systems', 'skills', 'certs', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [modalContent, setModalContent] = useState<{ title: string; text: string; image: string } | null>(null);

  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash && SECTION_IDS.includes(hash)) {
      setActiveSection(hash);
      window.requestAnimationFrame(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }, []);

  useEffect(() => {
    const sections = SECTION_IDS
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActiveSection(visible.target.id);
          window.history.replaceState(null, '', `#${visible.target.id}`);
        }
      },
      {
        rootMargin: '-35% 0px -45% 0px',
        threshold: [0.15, 0.35, 0.6]
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const openModal = (title: string, text: string, image: string) => {
    setModalContent({ title, text, image });
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setModalContent(null);
    document.body.style.overflow = '';
  };

  const goToSection = (id: string) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="site-container">
      {/* 1. Dynamic Glass Island Navigation Bar */}
      <DynamicGlassIsland activeSection={activeSection} setActiveSection={setActiveSection} />

      {/* 2. Main Dashboard Content (Layout Morph System) */}
      <main className="page-sections">
        <SectionWrapper id="home" key="home">
          <div className="hero-grid">
            {/* Left Side: 3D Hologram Sphere Canvas & Info Badges */}
            <div className="hologram-container">
              <HologramCanvas />
              <div className="profile-photo-ring">
                <img
                  src="/image.png"
                  alt="Shivam Kapate"
                  className="profile-photo"
                  onError={(event) => {
                    event.currentTarget.style.display = 'none';
                    event.currentTarget.parentElement?.classList.add('profile-photo-empty');
                  }}
                />
              </div>
              <div className="hologram-card-decorations">
                <span className="avatar-chip avatar-chip-left">500+ connections</span>
                <span className="avatar-chip avatar-chip-right">Nanded, Maharashtra</span>
              </div>
            </div>

            {/* Right Side: Professional Identity & Background Details */}
            <div className="hero-content">
              <span className="availability-status">
                <i aria-hidden="true" />
                Available — Python Developer &amp; AI/ML Engineer
              </span>
              <span className="hero-subtitle">
                1st &amp; 2nd Prize National Winner | Hackathon Winner | DIPEX 2026 State Finalist
              </span>
              <h1 className="hero-name" aria-label="Shivam Kapate">
                <span className="hero-name-first">Shivam</span>
                <span className="hero-name-last">Kapate</span>
              </h1>
              <p className="hero-description">
                Python Developer &amp; final-year B.Tech CSE student (2027) with 2 internships and 4 shipped projects spanning FastAPI backends, AI-powered OpenCV drone surveillance, IoT pipelines, and Flutter mobile apps.
              </p>

              <div className="hero-buttons">
                <button
                  onClick={() => {
                    goToSection('contact');
                  }}
                  className="btn btn-primary"
                >
                  GET IN TOUCH <ArrowRight size={16} />
                </button>
                <button
                  onClick={() => {
                    goToSection('certs');
                  }}
                  className="btn btn-secondary"
                >
                  View Credentials
                </button>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-resume"
                >
                  <Eye size={15} /> RESUME
                </a>
              </div>
            </div>
          </div>
        </SectionWrapper>

        <SectionWrapper id="timeline" key="timeline">
          <LinkedInFeed openModal={openModal} />
        </SectionWrapper>

        <SectionWrapper id="systems" key="systems">
          <Systems />
        </SectionWrapper>

        <SectionWrapper id="skills" key="skills">
          <Skills />
        </SectionWrapper>

        <SectionWrapper id="certs" key="certs">
          <Certificates openModal={openModal} />
        </SectionWrapper>

        <SectionWrapper id="contact" key="contact">
          <TerminalConsole />
        </SectionWrapper>
      </main>

      {/* 3. Site Footer & Infinite Marquee */}
      <footer className="site-footer">
        <div className="footer-curve" aria-hidden="true">
          <svg viewBox="0 0 1200 72" preserveAspectRatio="none" role="presentation">
            <path className="footer-curve-line footer-curve-line-cyan" d="M0 54 C170 54, 280 8, 600 36" />
            <path className="footer-curve-line footer-curve-line-indigo" d="M600 36 C850 62, 1010 18, 1200 18" />
          </svg>
        </div>
        <div className="footer-surface">
          <div className="footer-marquee" aria-hidden="true">
            <div className="footer-marquee-inner">
              <span>Python &amp; FastAPI</span>
              <span>AI &amp; OpenCV Vision</span>
              <span>Autonomous Drone Systems</span>
              <span>Flutter Mobile Apps</span>
              <span>Python &amp; FastAPI</span>
              <span>AI &amp; OpenCV Vision</span>
              <span>Autonomous Drone Systems</span>
              <span>Flutter Mobile Apps</span>
            </div>
          </div>

          <div className="footer-main">
            <div>
              <h3>Shivam Kapate</h3>
              <p>
                Python Developer &amp; AI/ML Engineer building production FastAPI microservices, real-time OpenCV drone systems, and cross-platform Flutter apps.
              </p>
            </div>
            <div className="footer-links">
              <a href="#home" onClick={(e) => { e.preventDefault(); goToSection('home'); }}>Home</a>
              <a href="#timeline" onClick={(e) => { e.preventDefault(); goToSection('timeline'); }}>LinkedIn</a>
              <a href="#systems" onClick={(e) => { e.preventDefault(); goToSection('systems'); }}>Systems</a>
              <a href="#skills" onClick={(e) => { e.preventDefault(); goToSection('skills'); }}>Skills</a>
            </div>
            <div className="footer-socials">
              <a href="https://in.linkedin.com/in/shivam-kapate-275784291" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
                <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="18" width="18" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>
              <a href="https://github.com/shivam-kapate" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="GitHub">
                <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="18" width="18" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                </svg>
              </a>
              <a href="mailto:shivamkapate0@gmail.com" className="social-link" aria-label="Email">
                <Mail size={18} />
              </a>
            </div>
          </div>

          <div className="footer-bottom">
            <span>&copy; {new Date().getFullYear()} Shivam Kapate. All rights reserved.</span>
            <span>Core: React-TS | Hardware Graphics: R3F &amp; GLSL Shaders</span>
          </div>
        </div>
      </footer>

      {/* 4. Glassmorphic Modal overlay details */}
      <AnimatePresence>
        {modalContent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="modal-overlay"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel modal-content"
            >
              <button onClick={closeModal} className="modal-close-btn" aria-label="Close modal">
                &times;
              </button>
              <div className="modal-img-container">
                <img src={modalContent.image} alt={modalContent.title} />
              </div>
              <div className="modal-details">
                <small>Expanded view</small>
                <h2>{modalContent.title}</h2>
                <p>{modalContent.text}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}