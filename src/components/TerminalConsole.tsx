import React, { useEffect, useRef, useState } from 'react';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

// Web3Forms frontend Access Key (safe for browser-side form integration; not a private Gmail credential).
// Replace "YOUR_ACCESS_KEY_HERE" with your Access Key from https://web3forms.com/
const WEB3FORMS_ACCESS_KEY = '96448bc6-40d2-4c5b-be64-b33a9a86c487';

const CONTACT_SUBJECT = 'New Portfolio Contact Message';
const MIN_MESSAGE_LENGTH = 10;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type TerminalStatus = 'ready' | 'sending...' | 'message sent' | 'error';

interface TerminalFeedback {
  type: 'loading' | 'validation' | 'success' | 'error';
  text: string;
}

export const TerminalConsole: React.FC = () => {
  const contactEmail = 'shivamkapate0@gmail.com';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [botcheck, setBotcheck] = useState(false);
  const [status, setStatus] = useState<TerminalStatus>('ready');
  const [feedback, setFeedback] = useState<TerminalFeedback | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isSubmittingRef = useRef(false);
  const statusTimerRef = useRef<number | null>(null);

  const clearStatusTimer = () => {
    if (statusTimerRef.current !== null) {
      window.clearTimeout(statusTimerRef.current);
      statusTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearStatusTimer();
  }, []);

  const clearFeedbackOnEdit = () => {
    if (feedback && feedback.type !== 'loading') {
      clearStatusTimer();
      setFeedback(null);
      setStatus('ready');
    }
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

    clearStatusTimer();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus('error');
      setFeedback({
        type: 'validation',
        text: '! Please complete all required fields.',
      });
      return;
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setStatus('error');
      setFeedback({
        type: 'validation',
        text: '! Please enter a valid email address.',
      });
      return;
    }

    if (trimmedMessage.length < MIN_MESSAGE_LENGTH) {
      setStatus('error');
      setFeedback({
        type: 'validation',
        text: `! Message must be at least ${MIN_MESSAGE_LENGTH} characters long.`,
      });
      return;
    }

    const payload = {
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: CONTACT_SUBJECT,
      name: trimmedName,
      email: trimmedEmail,
      message: trimmedMessage,
      botcheck,
    };

    isSubmittingRef.current = true;
    setIsSubmitting(true);
    setStatus('sending...');
    setFeedback({
      type: 'loading',
      text: 'Sending your message...',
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

      setStatus('message sent');
      setFeedback({
        type: 'success',
        text: '✓ Message sent successfully! Thank you for contacting me.',
      });
      setName('');
      setEmail('');
      setMessage('');
      setBotcheck(false);

      statusTimerRef.current = window.setTimeout(() => {
        setStatus('ready');
      }, 6000);
    } catch (error) {
      const rawMessage = error instanceof Error ? error.message.trim() : '';
      const isGeneric =
        !rawMessage ||
        rawMessage === 'Failed to fetch' ||
        rawMessage === 'Unable to send message. Please try again.';

      setStatus('error');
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

  const feedbackStatusClass =
    status === 'message sent'
      ? 'terminal-feedback-sent'
      : status === 'error'
        ? 'terminal-feedback-error'
        : '';

  return (
    <section className="section-container" id="contact">
      <div className="section-header">
        <small>Command Terminal</small>
        <h2>Contact console</h2>
      </div>

      <div className="terminal-container">
        <div className="terminal-header">
          <div className="terminal-buttons">
            <span className="terminal-btn terminal-btn-red" />
            <span className="terminal-btn terminal-btn-yellow" />
            <span className="terminal-btn terminal-btn-green" />
          </div>
          <span className="terminal-title">{contactEmail}:~/contact</span>
        </div>

        <form onSubmit={handleSubmit} className="terminal-body" noValidate>
          <input
            type="checkbox"
            name="botcheck"
            className="terminal-honeypot"
            checked={botcheck}
            onChange={(e) => setBotcheck(e.target.checked)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />

          <div className="terminal-row">
            <label className="terminal-prompt" htmlFor="terminal-name">$ enter --name</label>
            <input
              type="text"
              id="terminal-name"
              name="name"
              className="terminal-input"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                clearFeedbackOnEdit();
              }}
              placeholder="e.g. Shivam Kapate"
              autoComplete="name"
              required
              aria-required="true"
            />
          </div>

          <div className="terminal-row">
            <label className="terminal-prompt" htmlFor="terminal-email">$ enter --email</label>
            <input
              type="email"
              id="terminal-email"
              name="email"
              className="terminal-input"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                clearFeedbackOnEdit();
              }}
              placeholder="e.g. client@company.com"
              autoComplete="email"
              required
              aria-required="true"
            />
          </div>

          <div className="terminal-row">
            <label className="terminal-prompt" htmlFor="terminal-message">$ write --message</label>
            <textarea
              id="terminal-message"
              name="message"
              className="terminal-textarea"
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                clearFeedbackOnEdit();
              }}
              placeholder="e.g. I want to discuss a project, internship, or collaboration."
              rows={4}
              minLength={MIN_MESSAGE_LENGTH}
              required
              aria-required="true"
            />
          </div>

          <div className="terminal-actions">
            <button
              type="submit"
              className="btn btn-primary terminal-submit"
              disabled={isSubmitting}
              aria-busy={isSubmitting}
            >
              send mail
            </button>
            <div className={`terminal-feedback ${feedbackStatusClass}`.trim()} aria-live="polite">
              <span>{status}</span>
              <span className="terminal-cursor" />
            </div>
          </div>

          {feedback && (
            <div
              className={`terminal-status-banner terminal-status-${feedback.type}`}
              role={feedback.type === 'error' || feedback.type === 'validation' ? 'alert' : 'status'}
              aria-live="polite"
            >
              {feedback.text}
            </div>
          )}
        </form>
      </div>
    </section>
  );
};
