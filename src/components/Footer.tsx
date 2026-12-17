import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import { ArrowUpRight, Check, Mail, Phone } from 'lucide-react';

interface FooterProps {
  goToSection: (id: string) => void;
}

interface NavLinkItem {
  id: string;
  label: string;
  href?: string;
}

const CONTACT_EMAIL = 'shivamkapate0@gmail.com';
const CONTACT_PHONE_DISPLAY = '+91 7666382746';
const CONTACT_PHONE_HREF = 'tel:+917666382746';

const TECH_STACK = [
  'PYTHON',
  'FASTAPI',
  'REACT',
  'AI/ML & RAG',
  'FLUTTER',
  'SQL & MONGODB',
];

const NAV_LINKS: NavLinkItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'timeline', label: 'LinkedIn' },
  { id: 'github', label: 'GitHub', href: 'https://github.com/shivam-kapate' },
  { id: 'projects', label: 'Projects' },
  { id: 'certs', label: 'Certificates' },
];

function getISTClockAngles() {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
    hour12: false,
  });

  const parts = formatter.formatToParts(new Date());
  const readPart = (type: string) =>
    Number(parts.find((part) => part.type === type)?.value ?? 0);

  const hours = readPart('hour') % 12;
  const minutes = readPart('minute');
  const seconds = readPart('second');

  return {
    hourDeg: hours * 30 + minutes * 0.5,
    minuteDeg: minutes * 6 + seconds * 0.1,
    secondDeg: seconds * 6,
  };
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  },
};

export const Footer: React.FC<FooterProps> = ({ goToSection }) => {
  const footerSurfaceRef = useRef<HTMLDivElement>(null);
  const toastTimerRef = useRef<number | null>(null);

  const [clockAngles, setClockAngles] = useState(getISTClockAngles);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isSpotlightActive, setIsSpotlightActive] = useState(false);

  // Interactive cursor spotlight across the dark footer surface
  const mouseX = useMotionValue(-600);
  const mouseY = useMotionValue(-600);
  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 28 });
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 28 });
  const spotlightBackground = useMotionTemplate`radial-gradient(520px circle at ${smoothX}px ${smoothY}px, rgba(16, 185, 129, 0.085), rgba(6, 182, 212, 0.045) 42%, transparent 72%)`;

  // Magnetic pull physics for central CTA pill button
  const btnX = useMotionValue(0);
  const btnY = useMotionValue(0);
  const springBtnX = useSpring(btnX, { stiffness: 280, damping: 18, mass: 0.45 });
  const springBtnY = useSpring(btnY, { stiffness: 280, damping: 18, mass: 0.45 });

  useEffect(() => {
    const interval = window.setInterval(() => {
      setClockAngles(getISTClockAngles());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (msg: string) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToastMessage(msg);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  };

  const copyToClipboard = async (value: string, successLabel: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const helper = document.createElement('textarea');
        helper.value = value;
        helper.setAttribute('readonly', 'true');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
      }
      showToast(successLabel);
    } catch {
      showToast(`Copy: ${value}`);
    }
  };

  const handleSurfaceMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = footerSurfaceRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
    if (!isSpotlightActive) {
      setIsSpotlightActive(true);
    }
  };

  const handleSurfaceMouseLeave = () => {
    setIsSpotlightActive(false);
  };

  const handleMagneticMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    btnX.set(offsetX * 0.24);
    btnY.set(offsetY * 0.28);
  };

  const handleMagneticLeave = () => {
    btnX.set(0);
    btnY.set(0);
  };

  return (
    <footer className="portfolio-footer">
      {/* Top light-to-dark divider with centered upward SVG peak notch */}
      <motion.div
        className="footer-notch-divider"
        aria-hidden="true"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="footer-notch-wing" />
        <svg
          className="footer-notch-svg"
          viewBox="0 0 180 38"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="presentation"
        >
          <path
            d="M0 38 L0 28 C42 28 64 4 90 4 C116 4 138 28 180 28 L180 38 Z"
            fill="#0A0D0E"
          />
        </svg>
        <div className="footer-notch-wing" />
      </motion.div>

      <div
        ref={footerSurfaceRef}
        className="portfolio-footer-surface"
        onMouseMove={handleSurfaceMouseMove}
        onMouseLeave={handleSurfaceMouseLeave}
      >
        {/* Ambient radial glows */}
        <div className="footer-ambient-glow footer-ambient-emerald" aria-hidden="true" />
        <div className="footer-ambient-glow footer-ambient-cyan" aria-hidden="true" />

        {/* Interactive cursor spotlight */}
        <motion.div
          className="footer-cursor-spotlight"
          aria-hidden="true"
          style={{
            background: spotlightBackground,
            opacity: isSpotlightActive ? 1 : 0,
          }}
        />

        {/* Floating copy confirmation toast */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              className="footer-copy-toast"
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 12, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.95 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              <Check size={14} />
              <span>{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          className="portfolio-footer-inner"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* Top Status Pill & Headline */}
          <motion.div className="footer-hero-header" variants={itemVariants}>
            <div className="footer-status-pill">
              <span className="footer-live-dot" aria-hidden="true" />
              <span>OPEN TO WORK &bull; PYTHON &amp; AI/ML ENGINEER</span>
            </div>
            <h2 className="footer-headline">Let&rsquo;s build together.</h2>
          </motion.div>

          {/* 3-Column Middle Action Row */}
          <motion.div className="footer-action-grid" variants={itemVariants}>
            {/* Left Column: Direct Email */}
            <div className="footer-col-email">
              <button
                type="button"
                className="footer-email-trigger"
                onClick={() => copyToClipboard(CONTACT_EMAIL, 'Email copied to clipboard!')}
                title="Click to copy email address"
              >
                <span className="footer-email-text">{CONTACT_EMAIL}</span>
                <span className="footer-email-underline" aria-hidden="true" />
              </button>
              <span className="footer-copy-hint">Click to copy email</span>
            </div>

            {/* Center Column: Magnetic CTA Button */}
            <div className="footer-col-cta">
              <motion.button
                type="button"
                className="footer-magnetic-cta"
                style={{ x: springBtnX, y: springBtnY }}
                onMouseMove={handleMagneticMove}
                onMouseLeave={handleMagneticLeave}
                whileTap={{ scale: 0.96 }}
                onClick={() => goToSection('contact')}
              >
                <span>Get in touch</span>
                <span className="footer-cta-arrow" aria-hidden="true">
                  <ArrowUpRight size={17} />
                </span>
              </motion.button>
            </div>

            {/* Right Column: Live IST Analog Clock & Contact Info */}
            <div className="footer-col-clock">
              <div className="footer-clock-wrap" aria-label="Live Indian Standard Time analog clock">
                <svg className="footer-analog-clock" viewBox="0 0 64 64" role="img" aria-label="IST Clock">
                  <circle cx="32" cy="32" r="29" className="clock-ring" />
                  <circle cx="32" cy="7" r="1.2" className="clock-tick" />
                  <circle cx="57" cy="32" r="1.2" className="clock-tick" />
                  <circle cx="32" cy="57" r="1.2" className="clock-tick" />
                  <circle cx="7" cy="32" r="1.2" className="clock-tick" />

                  {/* Hour Hand */}
                  <line
                    x1="32"
                    y1="32"
                    x2="32"
                    y2="17"
                    className="clock-hand-hour"
                    transform={`rotate(${clockAngles.hourDeg} 32 32)`}
                  />
                  {/* Minute Hand */}
                  <line
                    x1="32"
                    y1="32"
                    x2="32"
                    y2="11"
                    className="clock-hand-minute"
                    transform={`rotate(${clockAngles.minuteDeg} 32 32)`}
                  />
                  {/* Second Hand */}
                  <line
                    x1="32"
                    y1="36"
                    x2="32"
                    y2="9"
                    className="clock-hand-second"
                    transform={`rotate(${clockAngles.secondDeg} 32 32)`}
                  />
                  <circle cx="32" cy="32" r="2.2" className="clock-center-dot" />
                </svg>
              </div>

              <div className="footer-clock-meta">
                <a
                  href={CONTACT_PHONE_HREF}
                  className="footer-phone-link"
                  onClick={() => copyToClipboard(CONTACT_PHONE_DISPLAY, 'Phone number copied to clipboard!')}
                  title="Call or copy phone number"
                >
                  {CONTACT_PHONE_DISPLAY}
                </a>
                <p className="footer-availability-line">
                  India (IST) &bull; Open to Remote, Hybrid &amp; On-site
                </p>
                <p className="footer-location-line">
                  Pune / Hyderabad / Bengaluru / Remote
                </p>
              </div>
            </div>
          </motion.div>

          {/* Tech Stack Pills Row */}
          <motion.div className="footer-tech-row" variants={itemVariants}>
            {TECH_STACK.map((tech, index) => (
              <React.Fragment key={tech}>
                <motion.span
                  className="footer-tech-pill"
                  whileHover={{ y: -2, scale: 1.03 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                >
                  {tech}
                </motion.span>
                {index < TECH_STACK.length - 1 && (
                  <span className="footer-tech-sep" aria-hidden="true">&bull;</span>
                )}
              </React.Fragment>
            ))}
          </motion.div>

          {/* Bottom Bar */}
          <motion.div className="footer-bottom-bar" variants={itemVariants}>
            <span className="footer-copyright">
              &copy; {new Date().getFullYear()} Shivam Kapate. All rights reserved.
            </span>

            <nav className="footer-bottom-nav" aria-label="Footer navigation">
              {NAV_LINKS.map((item, index) => (
                <React.Fragment key={item.id}>
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer-bottom-link"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <a
                      href={`#${item.id}`}
                      className="footer-bottom-link"
                      onClick={(e) => {
                        e.preventDefault();
                        goToSection(item.id);
                      }}
                    >
                      {item.label}
                    </a>
                  )}
                  {index < NAV_LINKS.length - 1 && (
                    <span className="footer-nav-sep" aria-hidden="true">&bull;</span>
                  )}
                </React.Fragment>
              ))}
            </nav>

            <div className="footer-social-icons">
              <motion.a
                href="https://github.com/shivam-kapate"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-icon-btn"
                aria-label="GitHub"
                whileHover={{ scale: 1.12, y: -2 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 420, damping: 20 }}
              >
                <svg
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="1.9"
                  viewBox="0 0 24 24"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  width="17"
                  height="17"
                  aria-hidden="true"
                >
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                </svg>
              </motion.a>

              <motion.a
                href="https://in.linkedin.com/in/shivam-kapate-275784291"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-icon-btn"
                aria-label="LinkedIn"
                whileHover={{ scale: 1.12, y: -2 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 420, damping: 20 }}
              >
                <svg
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="1.9"
                  viewBox="0 0 24 24"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  width="17"
                  height="17"
                  aria-hidden="true"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </motion.a>

              <motion.a
                href={`mailto:${CONTACT_EMAIL}`}
                className="footer-icon-btn"
                aria-label="Email"
                whileHover={{ scale: 1.12, y: -2 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 420, damping: 20 }}
              >
                <Mail size={17} />
              </motion.a>

              <motion.a
                href={CONTACT_PHONE_HREF}
                className="footer-icon-btn"
                aria-label="Phone"
                whileHover={{ scale: 1.12, y: -2 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 420, damping: 20 }}
              >
                <Phone size={17} />
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
};
