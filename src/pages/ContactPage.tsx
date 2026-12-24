import { useState, type FormEvent } from 'react';
import { Check, CheckCircle2, Copy, Globe2, Mail, Send } from 'lucide-react';
import { GEOGRAPHIC_PRIORITIES, PARTNERSHIP_CATEGORIES } from '../data/charterData';

const CONTACT_EMAIL = 'info@abiri.africa';

export function ContactPage() {
  const [name, setName] = useState('');
  const [affiliation, setAffiliation] = useState('');
  const [inquiryType, setInquiryType] = useState('Research Collaboration');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable in non-secure context; ignore silently
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const finalSubject = subject.trim()
      ? `[${inquiryType}] ${subject.trim()}`
      : `[ABIRI Inquiry] ${inquiryType}`;

    const bodyLines = [
      `Name: ${name.trim() || 'Not provided'}`,
      `Affiliation: ${affiliation.trim() || 'Not provided'}`,
      `Inquiry Type: ${inquiryType}`,
      '',
      message.trim(),
    ];

    const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      finalSubject
    )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;

    window.location.href = mailtoUrl;
    setSubmitted(true);
  };

  return (
    <>
      <section className="hero" style={{ paddingBottom: 42 }}>
        <div className="container">
          <span className="eyebrow">
            <Mail size={14} />
            Get in Touch
          </span>
          <h1 className="hero-title" style={{ maxWidth: '22ch' }}>
            Contact ABIRI
          </h1>
          <p className="hero-description">
            For research collaborations, academic inquiries, policy discussions, or
            general correspondence, reach out directly via{' '}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              style={{
                color: 'var(--accent-terracotta)',
                fontWeight: 600,
                textDecoration: 'underline',
              }}
            >
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div className="card" style={{ padding: 28 }}>
              <span className="eyebrow">Direct Email</span>
              <h2
                className="font-serif"
                style={{ fontSize: '1.85rem', fontWeight: 400, marginTop: 8 }}
              >
                {CONTACT_EMAIL}
              </h2>
              <p
                style={{
                  fontSize: '0.93rem',
                  color: 'var(--ink-secondary)',
                  marginTop: 8,
                }}
              >
                All inquiries regarding research partnerships, working papers,
                advisory roles, and speaking engagements are received at this address.
              </p>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 10,
                  marginTop: 18,
                }}
              >
                <a href={`mailto:${CONTACT_EMAIL}`} className="btn-primary">
                  <Mail size={16} />
                  Open Email Client
                </a>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={handleCopyEmail}
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  {copied ? 'Copied!' : 'Copy Address'}
                </button>
              </div>
            </div>

            <div className="card" style={{ padding: 28 }}>
              <span className="eyebrow" style={{ color: 'var(--accent-teal)' }}>
                <Globe2 size={14} />
                Collaboration Scope
              </span>
              <h3
                className="font-serif"
                style={{ fontSize: '1.55rem', fontWeight: 400, margin: '8px 0 12px' }}
              >
                Intended Partner Ecosystem
              </h3>
              <ul className="clean-list">
                {PARTNERSHIP_CATEGORIES.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={15} color="var(--accent-teal)" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div
                style={{
                  marginTop: 16,
                  paddingTop: 14,
                  borderTop: '1px solid var(--border-subtle)',
                  fontSize: '0.86rem',
                  color: 'var(--ink-secondary)',
                }}
              >
                <strong>Geographic Focus:</strong>{' '}
                {GEOGRAPHIC_PRIORITIES.map((g) => g.country).join(', ')}, and broader
                African &amp; international research contexts.
              </div>
            </div>
          </div>

          <div className="card" style={{ padding: 32 }}>
            <span className="eyebrow">Compose Message</span>
            <h2
              className="font-serif"
              style={{ fontSize: '1.9rem', fontWeight: 400, marginTop: 8 }}
            >
              Send an Email to {CONTACT_EMAIL}
            </h2>
            <p
              style={{
                fontSize: '0.92rem',
                color: 'var(--ink-secondary)',
                marginTop: 6,
                marginBottom: 22,
              }}
            >
              Fill in your details below and click <strong>Compose Email</strong> to
              launch your default email application pre-addressed to{' '}
              <code>{CONTACT_EMAIL}</code>.
            </p>

            <form
              onSubmit={handleSubmit}
              style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
            >
              <div className="grid-2">
                <div className="form-field">
                  <label htmlFor="contact-name" className="form-label">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    className="form-input"
                    placeholder="Dr. Adaobi Okafor"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-affiliation" className="form-label">
                    Institution / Organisation
                  </label>
                  <input
                    id="contact-affiliation"
                    type="text"
                    className="form-input"
                    placeholder="University, Lab, or Civil Society"
                    value={affiliation}
                    onChange={(e) => setAffiliation(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid-2">
                <div className="form-field">
                  <label htmlFor="contact-type" className="form-label">
                    Inquiry Type
                  </label>
                  <select
                    id="contact-type"
                    className="form-select"
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value)}
                  >
                    <option value="Research Collaboration">Research Collaboration</option>
                    <option value="Academic / Policy Inquiry">
                      Academic / Policy Inquiry
                    </option>
                    <option value="Advisory / Mentorship">Advisory / Mentorship</option>
                    <option value="Media & Speaking">Media &amp; Speaking</option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-subject" className="form-label">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    className="form-input"
                    placeholder="Brief subject line"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-message" className="form-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  className="form-textarea"
                  placeholder="Write your message for the ABIRI research team..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: 12,
                  marginTop: 4,
                }}
              >
                <button type="submit" className="btn-primary">
                  <Send size={16} />
                  Compose Email
                </button>

                {submitted && (
                  <span
                    style={{
                      fontSize: '0.86rem',
                      color: 'var(--accent-teal)',
                      fontWeight: 500,
                    }}
                  >
                    Email draft opened for {CONTACT_EMAIL}.
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
