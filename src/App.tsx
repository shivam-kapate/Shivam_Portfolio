import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Eye } from 'lucide-react';
import { DynamicGlassIsland } from './components/DynamicGlassIsland';
import { HologramCanvas } from './components/HologramCanvas';
import { SectionWrapper } from './components/SectionWrapper';
import { LinkedInFeed } from './components/LinkedInFeed';
import { Systems } from './components/HardwareWidgets';
import { Certificates } from './components/Certificates';
import { TerminalConsole } from './components/TerminalConsole';
import { Footer } from './components/Footer';

const SECTION_IDS = ['home', 'timeline', 'systems', 'certs', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [modalContent, setModalContent] = useState<{ title: string; text: string; image: string } | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = window.localStorage.getItem('portfolio-theme');
      return saved === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem('portfolio-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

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
    <>
      <div className="site-container">
        {/* 1. Dynamic Glass Island Navigation Bar */}
      <DynamicGlassIsland
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      {/* 2. Main Dashboard Content (Layout Morph System) */}
      <main className="page-sections">
        <SectionWrapper id="home" key="home">
          <div className="hero-grid">
            {/* Left Side: 3D Hologram Sphere Canvas & Info Badges */}
            <div className="hologram-container">
              <HologramCanvas theme={theme} />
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

        <SectionWrapper id="certs" key="certs">
          <Certificates openModal={openModal} />
        </SectionWrapper>

        <SectionWrapper id="contact" key="contact">
          <TerminalConsole />
        </SectionWrapper>
      </main>
    </div>

      {/* 3. Dark Interactive Footer */}
      <Footer goToSection={goToSection} />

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
    </>
  );
}