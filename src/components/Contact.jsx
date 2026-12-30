import React, { useState } from 'react';
import {
  Mail,
  MapPin,
  Globe,
  Briefcase,
  Send,
  Check,
  Copy,
  AlertCircle,
} from 'lucide-react';
import PORTFOLIO_CONFIG from '../data/portfolioConfig';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const Contact = () => {
  const { contact, images } = PORTFOLIO_CONFIG;
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedSubject = formData.subject.trim() || 'Portfolio Inquiry';
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus({
        type: 'error',
        message: 'Please fill in your name, email address, and message.',
      });
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      setStatus({
        type: 'error',
        message: 'Please enter a valid email address.',
      });
      return;
    }

    // If Web3Forms key is configured, submit directly over HTTPS
    if (contact.web3formsAccessKey) {
      setSubmitting(true);
      setStatus({ type: '', message: '' });

      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: contact.web3formsAccessKey,
            name: trimmedName,
            email: trimmedEmail,
            subject: trimmedSubject,
            message: trimmedMessage,
          }),
        });

        const result = await response.json();
        if (response.ok && result.success) {
          setFormData(INITIAL_FORM);
          setStatus({
            type: 'success',
            message: 'Your message was received! I will get back to you within 24 hours.',
          });
        } else {
          setStatus({
            type: 'error',
            message: 'Could not send message right now. Please email me directly instead.',
          });
        }
      } catch {
        setStatus({
          type: 'error',
          message: 'Network error while sending. Please email me directly at ' + contact.email,
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Graceful mailto fallback when no form API key is configured yet
    const bodyText = `Hi Thenamudhan,\n\n${trimmedMessage}\n\n— ${trimmedName} (${trimmedEmail})`;
    const mailtoHref = `mailto:${contact.email}?subject=${encodeURIComponent(
      trimmedSubject
    )}&body=${encodeURIComponent(bodyText)}`;

    window.location.href = mailtoHref;
    setFormData(INITIAL_FORM);
    setStatus({
      type: 'success',
      message: `Opening your email client to send directly to ${contact.email}.`,
    });
  };

  return (
    <section
      id="contact"
      className="parallax-section contact-parallax"
      style={{ backgroundImage: `url(${images.contactBg})` }}
      aria-labelledby="contact-heading"
    >
      <div className="parallax-overlay parallax-overlay--deep" aria-hidden="true" />

      <div className="container contact-wrap">
        <div className="contact-header">
          <h2 id="contact-heading" className="contact-header__title">
            {contact.heading}
          </h2>
          <p className="contact-header__sub">{contact.subheading}</p>
        </div>

        <div className="contact-split">
          {/* Left Column: Crisp White-Field Contact Form matching reference */}
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="form-field">
              <label htmlFor="contact-name">Your Name (required)</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="Jane Doe"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-email">Your Email (required)</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="jane@company.com"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="Forward Deployed Engineer Opportunity"
                value={formData.subject}
                onChange={handleChange}
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Your Message (required)</label>
              <textarea
                id="contact-message"
                name="message"
                rows={6}
                required
                placeholder="Tell me about the role, team, or project..."
                value={formData.message}
                onChange={handleChange}
              />
            </div>

            {status.message && (
              <div
                className={`form-status form-status--${status.type}`}
                role="status"
                aria-live="polite"
              >
                {status.type === 'error' ? (
                  <AlertCircle size={17} />
                ) : (
                  <Check size={17} />
                )}
                <span>{status.message}</span>
              </div>
            )}

            <button
              type="submit"
              className="cta-btn cta-btn--blue contact-form__submit"
              disabled={submitting}
            >
              <Send size={16} />
              <span>{submitting ? 'Sending...' : 'SEND'}</span>
            </button>
          </form>

          {/* Right Column: Contact Details + Embedded Chennai Google Map */}
          <div className="contact-info">
            <ul className="contact-list">
              <li className="contact-list__item">
                <Mail size={19} className="contact-list__icon" aria-hidden="true" />
                <div className="contact-list__email-row">
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                  <button
                    type="button"
                    className="copy-email-btn"
                    onClick={handleCopyEmail}
                    title="Copy email address"
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </li>

              <li className="contact-list__item">
                <MapPin size={19} className="contact-list__icon" aria-hidden="true" />
                <span>{contact.currentLocation}</span>
              </li>

              <li className="contact-list__item">
                <Globe size={19} className="contact-list__icon" aria-hidden="true" />
                <span>{contact.relocation}</span>
              </li>

              <li className="contact-list__item">
                <Briefcase size={19} className="contact-list__icon" aria-hidden="true" />
                <span>{contact.targetRole}</span>
              </li>
            </ul>

            <div className="contact-map">
              <iframe
                title="Chennai, India location map"
                src={contact.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <p className="contact-response-note">{contact.responseNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
