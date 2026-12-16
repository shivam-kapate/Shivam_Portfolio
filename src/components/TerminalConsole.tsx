import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Loader2,
  Mail,
  Phone,
  Sparkles,
} from 'lucide-react';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

// Web3Forms frontend Access Key (safe for browser-side form integration; not a private Gmail credential).
const WEB3FORMS_ACCESS_KEY = '96448bc6-40d2-4c5b-be64-b33a9a86c487';

const MIN_MESSAGE_LENGTH = 10;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const CONTACT_EMAIL = 'shivamkapate0@gmail.com';
const CONTACT_PHONE_DISPLAY = '+91 7666382746';
const CONTACT_PHONE_HREF = 'tel:+917666382746';

interface ContactFeedback {
  type: 'loading' | 'validation' | 'success' | 'error';
  text: string;
}

const HIGHLIGHTS = [
  'Available Immediately (Pune / Bengaluru / Remote)',
  'Core Stack: Python • FastAPI • OpenCV • AI/ML • Flutter',
  '2 Internships completed • Hackathon Winner',
];

const sectionReveal = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemReveal = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  },
};

export const TerminalConsole: React.FC = () => {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [botcheck, setBotcheck] = useState(false);
  const [feedback, setFeedback] = useState<ContactFeedback | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [cardHovered, setCardHovered] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);
  const isSubmittingRef = useRef(false);
  const copyTimerRef = useRef<number | null>(null);
  const feedbackTimerRef = useRef<number | null>(null);

  // Smooth cursor-reactive sheen on the inquiry card
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const smoothX = useSpring(mouseX, { stiffness: 240, damping: 28 });
  const smoothY = useSpring(mouseY, { stiffness: 240, damping: 28 });
  const cardSheen = useMotionTemplate`radial-gradient(420px circle at ${smoothX}px ${smoothY}px, rgba(37, 99, 235, 0.06), rgba(6, 182, 212, 0.035) 45%, transparent 72%)`;

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      if (feedbackTimerRef.current !== null) window.clearTimeout(feedbackTimerRef.current);
    };
  }, []);

  const clearFeedbackOnEdit = () => {
    if (feedback && feedback.type !== 'loading') {
      if (feedbackTimerRef.current !== null) {
        window.clearTimeout(feedbackTimerRef.current);
        feedbackTimerRef.current = null;
      }
      setFeedback(null);
    }
  };

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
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
      setCopiedField(field);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopiedField(null), 2200);
    } catch {
      // ignore clipboard errors silently
    }
  };

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
    if (!cardHovered) setCardHovered(true);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSubmittingRef.current) {
      return;
    }

    // Honeypot check: ignore automated submissions that interact with the hidden field.
    if (botcheck) {
      return;
    }

    if (feedbackTimerRef.current !== null) {
      window.clearTimeout(feedbackTimerRef.current);
      feedbackTimerRef.current = null;
    }

    const trimmedName = name.trim();
    const trimmedCompany = company.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFeedback({
        type: 'validation',
        text: 'Please complete your name, email, and opportunity details.',
      });
      return;
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setFeedback({
        type: 'validation',
        text: 'Please enter a valid email address.',
      });
      return;
    }

    if (trimmedMessage.length < MIN_MESSAGE_LENGTH) {
      setFeedback({
        type: 'validation',
        text: `Message must be at least ${MIN_MESSAGE_LENGTH} characters long.`,
      });
      return;
    }

    const subjectLine = trimmedCompany
      ? `New Opportunity Inquiry from ${trimmedName} (${trimmedCompany})`
      : `New Portfolio Inquiry from ${trimmedName}`;

    const payload = {
      access_key: WEB3FORMS_ACCESS_KEY,
      from_name: 'Shivam Kapate Portfolio',
      subject: subjectLine,
      name: trimmedName,
      company: trimmedCompany || 'Not specified',
      email: trimmedEmail,
      message: trimmedMessage,
      botcheck,
    };

    isSubmittingRef.current = true;
    setIsSubmitting(true);
    setFeedback({
      type: 'loading',
      text: 'Sending your inquiry...',
    });

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const rawText = await response.text();
      let result: { success?: boolean; message?: string } = {};

      try {
        result = rawText ? JSON.parse(rawText) : {};
      } catch {
        result = {};
      }

      if (!response.ok || result.success !== true) {
        throw new Error(result.message || 'Unable to send message. Please try again.');
      }

      setFeedback({
        type: 'success',
        text: '✓ Opportunity sent successfully! Thank you for reaching out.',
      });
      setName('');
      setCompany('');
      setEmail('');
      setMessage('');
      setBotcheck(false);

      feedbackTimerRef.current = window.setTimeout(() => {
        setFeedback(null);
      }, 6500);
    } catch (error) {
      const rawMessage = error instanceof Error ? error.message.trim() : '';
      const isGeneric =
        !rawMessage ||
        rawMessage === 'Failed to fetch' ||
        rawMessage === 'Unable to send message. Please try again.';

      setFeedback({
        type: 'error',
        text: isGeneric
          ? '✗ Unable to send message. Please try again.'
          : `✗ Unable to send message: ${rawMessage}`,
      });
    } finally {
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <section className="section-container contact-showcase-section" id="contact">
      <div className="contact-grid-backdrop" aria-hidden="true" />

      <motion.div
        className="contact-showcase-grid"
        variants={sectionReveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        {/* Left Column: Pitch, Highlights & Direct Channels */}
        <div className="contact-pitch-col">
          <motion.div className="contact-open-pill" variants={itemReveal}>
            <span className="contact-open-dot" aria-hidden="true" />
            <span>OPEN TO WORK &bull; SEEKING FULL-TIME ROLES &amp; INTERNSHIPS</span>
          </motion.div>

          <motion.p className="contact-eyebrow" variants={itemReveal}>
            PYTHON DEVELOPER &amp; AI/ML ENGINEER &bull; B.TECH CSE (2027)
          </motion.p>

          <motion.h2 className="contact-hero-heading" variants={itemReveal}>
            Let&rsquo;s work together.
          </motion.h2>

          <motion.p className="contact-lead-copy" variants={itemReveal}>
            Looking for Python, FastAPI, AI/ML, or Computer Vision roles. Ready to join
            immediately for internships or full-time developer positions.
          </motion.p>

          <motion.ul className="contact-highlights-list" variants={itemReveal}>
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="contact-highlight-item">
                <Sparkles size={14} className="contact-highlight-icon" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </motion.ul>

          <motion.div className="contact-action-rows" variants={itemReveal}>
            <div className="contact-chip-row">
              <motion.button
                type="button"
                className="contact-chip-btn"
                onClick={() => handleCopy(CONTACT_EMAIL, 'email')}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                title="Click to copy email"
              >
                <Mail size={15} className="contact-chip-icon" />
                <span>{copiedField === 'email' ? 'Email copied!' : CONTACT_EMAIL}</span>
                {copiedField === 'email' ? (
                  <Check size={14} className="contact-chip-copied" />
                ) : (
                  <Copy size={13} className="contact-chip-copy-icon" />
                )}
              </motion.button>

              <motion.a
                href={CONTACT_PHONE_HREF}
                className="contact-chip-btn"
                onClick={() => handleCopy(CONTACT_PHONE_DISPLAY, 'phone')}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                title="Call or copy phone number"
              >
                <Phone size={15} className="contact-chip-icon" />
                <span>{copiedField === 'phone' ? 'Phone copied!' : CONTACT_PHONE_DISPLAY}</span>
              </motion.a>
            </div>

            <div className="contact-chip-row">
              <motion.a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-chip-btn contact-chip-secondary"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <FileText size={15} className="contact-chip-icon" />
                <span>View Resume</span>
                <ArrowUpRight size={14} className="contact-chip-arrow" />
              </motion.a>

              <motion.a
                href="https://in.linkedin.com/in/shivam-kapate-275784291"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-chip-btn contact-chip-secondary"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <svg
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  width="14"
                  height="14"
                  className="contact-chip-icon"
                  aria-hidden="true"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
                <span>LinkedIn</span>
                <ArrowUpRight size={14} className="contact-chip-arrow" />
              </motion.a>

              <motion.a
                href="https://github.com/shivam-kapate"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-chip-btn contact-chip-secondary"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <svg
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  width="14"
                  height="14"
                  className="contact-chip-icon"
                  aria-hidden="true"
                >
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                </svg>
                <span>GitHub</span>
                <ArrowUpRight size={14} className="contact-chip-arrow" />
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Elevated Recruiter & Team Inquiries Card */}
        <motion.div
          ref={cardRef}
          className="contact-inquiry-card"
          variants={itemReveal}
          onMouseMove={handleCardMouseMove}
          onMouseLeave={() => setCardHovered(false)}
        >
          <motion.div
            className="contact-card-sheen"
            aria-hidden="true"
            style={{
              background: cardSheen,
              opacity: cardHovered ? 1 : 0,
            }}
          />

          <div className="contact-card-header">
            <h3>RECRUITER &amp; TEAM INQUIRIES</h3>
            <p>Send an internship, job opportunity, or technical inquiry</p>
          </div>

          <form onSubmit={handleSubmit} className="contact-inquiry-form" noValidate>
            <input
              type="checkbox"
              name="botcheck"
              className="contact-honeypot"
              checked={botcheck}
              onChange={(e) => setBotcheck(e.target.checked)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            <div className="contact-form-row-2">
              <div className="contact-field-group">
                <label htmlFor="contact-name" className="contact-field-label">
                  Your Name
                </label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  className="contact-field-input"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    clearFeedbackOnEdit();
                  }}
                  placeholder="e.g., Hiring Manager, Team Lead"
                  autoComplete="name"
                  required
                  aria-required="true"
                />
              </div>

              <div className="contact-field-group">
                <label htmlFor="contact-company" className="contact-field-label">
                  Company / Organization
                </label>
                <input
                  type="text"
                  id="contact-company"
                  name="company"
                  className="contact-field-input"
                  value={company}
                  onChange={(e) => {
                    setCompany(e.target.value);
                    clearFeedbackOnEdit();
                  }}
                  placeholder="e.g., Tech Corp, Startup"
                  autoComplete="organization"
                />
              </div>
            </div>

            <div className="contact-field-group">
              <label htmlFor="contact-email" className="contact-field-label">
                Your Email
              </label>
              <input
                type="email"
                id="contact-email"
                name="email"
                className="contact-field-input"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  clearFeedbackOnEdit();
                }}
                placeholder="e.g., recruiter@company.com"
                autoComplete="email"
                required
                aria-required="true"
              />
            </div>

            <div className="contact-field-group">
              <label htmlFor="contact-message" className="contact-field-label">
                Message / Opportunity Details
              </label>
              <textarea
                id="contact-message"
                name="message"
                className="contact-field-textarea"
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  clearFeedbackOnEdit();
                }}
                placeholder="Tell me about the job role, internship, or team you're hiring for..."
                rows={4}
                minLength={MIN_MESSAGE_LENGTH}
                required
                aria-required="true"
              />
            </div>

            <div className="contact-form-actions">
              <motion.button
                type="submit"
                className="contact-submit-primary"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
                whileHover={isSubmitting ? undefined : { y: -2 }}
                whileTap={isSubmitting ? undefined : { scale: 0.985 }}
                transition={{ type: 'spring', stiffness: 400, damping: 24 }}
              >
                <span className="contact-submit-main">
                  <span>{isSubmitting ? 'SENDING INQUIRY...' : 'SUBMIT OPPORTUNITY'}</span>
                  {isSubmitting ? (
                    <Loader2 size={15} className="contact-spinner" />
                  ) : (
                    <ArrowRight size={15} className="contact-submit-arrow" />
                  )}
                </span>
                <span className="contact-submit-sub">GET IN TOUCH</span>
              </motion.button>

              <motion.a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-resume-secondary"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.985 }}
                transition={{ type: 'spring', stiffness: 400, damping: 24 }}
              >
                <span>VIEW RESUME (PDF)</span>
                <FileText size={15} />
              </motion.a>
            </div>

            <AnimatePresence mode="wait">
              {feedback && (
                <motion.div
                  key={`${feedback.type}-${feedback.text}`}
                  className={`contact-status-banner contact-status-${feedback.type}`}
                  role={feedback.type === 'error' || feedback.type === 'validation' ? 'alert' : 'status'}
                  aria-live="polite"
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.98 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                >
                  {feedback.text}
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </motion.div>
      </motion.div>
    </section>
  );
};
