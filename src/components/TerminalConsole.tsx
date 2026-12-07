import React, { useState } from 'react';

export const TerminalConsole: React.FC = () => {
  const contactEmail = 'shivamkapate0@gmail.com';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('ready');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload = {
      source: 'Shivam Kapate Portfolio',
      submittedAt: new Date().toISOString(),
      name,
      email,
      message,
    };

    try {
      setStatus('sending...');

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const rawText = await response.text();
      let result: { message?: string } = {};

      try {
        result = rawText ? JSON.parse(rawText) : {};
      } catch {
        result = {};
      }

      if (!response.ok) {
        throw new Error(result.message || 'Failed to send message');
      }

      setStatus('message sent');
      setName('');
      setEmail('');
      setMessage('');
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'failed to send');
    }

    setTimeout(() => {
      setStatus('ready');
    }, 5000);
  };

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

        <form onSubmit={handleSubmit} className="terminal-body">
          <div className="terminal-row">
            <label className="terminal-prompt" htmlFor="terminal-name">$ enter --name</label>
            <input
              type="text"
              id="terminal-name"
              className="terminal-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Shivam Kapate"
              required
            />
          </div>

          <div className="terminal-row">
            <label className="terminal-prompt" htmlFor="terminal-email">$ enter --email</label>
            <input
              type="email"
              id="terminal-email"
              className="terminal-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. client@company.com"
              required
            />
          </div>

          <div className="terminal-row">
            <label className="terminal-prompt" htmlFor="terminal-message">$ write --message</label>
            <textarea
              id="terminal-message"
              className="terminal-textarea"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="e.g. I want to discuss a project, internship, or collaboration."
              rows={4}
              required
            />
          </div>

          <div className="terminal-actions">
            <button type="submit" className="btn btn-primary terminal-submit">
              send mail
            </button>
            <div className="terminal-feedback">
              <span>{status}</span>
              <span className="terminal-cursor" />
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};
