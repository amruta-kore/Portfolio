import { useState } from 'react';
import { Code2, Copy, Github, Linkedin, Mail, Phone, Send, Terminal } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function PageContact({ onNotify }) {
  const { personal, internshipTracks } = PORTFOLIO_DATA;
  const [selectedRole, setSelectedRole] = useState(internshipTracks[0].title);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleCopy = async (val, label) => {
    try {
      await navigator.clipboard.writeText(val);
      onNotify(`${label} copied!`);
    } catch {
      onNotify(`${label}: ${val}`);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      onNotify('Please complete all fields.');
      return;
    }

    const subject = encodeURIComponent(
      `${selectedRole} Internship Inquiry from ${form.name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\nTrack: ${selectedRole}\n\n${form.message.trim()}`
    );
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
    onNotify('Opening your email app...');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section aria-label="Contact">
      <div className="page-head">
        <span className="page-kicker">06 · Get in Touch</span>
        <h2 className="page-title">Let&apos;s Connect</h2>
        <p className="page-sub">
          Open to internships in Data Analysis, Full-Stack Development, and Machine Learning, as
          well as hackathon collaborations.
        </p>
      </div>

      <div className="glass-grid-2">
        <article
          className="glass-card"
          style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1.25rem' }}
        >
          <div>
            <div className="card-ribbon ribbon-indigo" />
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.85rem' }}>Contact Details</h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.6rem',
                  padding: '0.8rem 0.95rem',
                  borderRadius: '14px',
                  background: 'var(--surface-soft)',
                  border: '1px solid var(--border)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                  <Mail size={16} style={{ color: 'var(--indigo)' }} />
                  <a href={`mailto:${personal.email}`} style={{ fontSize: '0.9rem', fontWeight: 500 }}>
                    {personal.email}
                  </a>
                </div>
                <button
                  type="button"
                  className="pill-link"
                  style={{ padding: '0.32rem 0.7rem', fontSize: '0.75rem' }}
                  onClick={() => handleCopy(personal.email, 'Email')}
                >
                  <Copy size={13} />
                  <span>Copy</span>
                </button>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.6rem',
                  padding: '0.8rem 0.95rem',
                  borderRadius: '14px',
                  background: 'var(--surface-soft)',
                  border: '1px solid var(--border)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                  <Phone size={16} style={{ color: 'var(--teal)' }} />
                  <a href={`tel:${personal.phone.replace(/\s+/g, '')}`} style={{ fontSize: '0.9rem', fontWeight: 500 }}>
                    {personal.phone}
                  </a>
                </div>
                <button
                  type="button"
                  className="pill-link"
                  style={{ padding: '0.32rem 0.7rem', fontSize: '0.75rem' }}
                  onClick={() => handleCopy(personal.phone, 'Phone')}
                >
                  <Copy size={13} />
                  <span>Copy</span>
                </button>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
            <a href={personal.github} target="_blank" rel="noreferrer" className="btn btn-soft" style={{ padding: '0.52rem 0.95rem', fontSize: '0.82rem' }}>
              <Github size={15} />
              <span>GitHub</span>
            </a>
            <a href={personal.linkedin} target="_blank" rel="noreferrer" className="btn btn-soft" style={{ padding: '0.52rem 0.95rem', fontSize: '0.82rem' }}>
              <Linkedin size={15} style={{ color: 'var(--indigo)' }} />
              <span>LinkedIn</span>
            </a>
            <a href={personal.leetcode} target="_blank" rel="noreferrer" className="btn btn-soft" style={{ padding: '0.52rem 0.95rem', fontSize: '0.82rem' }}>
              <Code2 size={15} style={{ color: 'var(--amber)' }} />
              <span>LeetCode</span>
            </a>
            <a href={personal.hackerrank} target="_blank" rel="noreferrer" className="btn btn-soft" style={{ padding: '0.52rem 0.95rem', fontSize: '0.82rem' }}>
              <Terminal size={15} style={{ color: 'var(--teal)' }} />
              <span>HackerRank</span>
            </a>
          </div>
        </article>

        <form className="glass-card" onSubmit={handleSubmit}>
          <div className="card-ribbon ribbon-teal" />
          <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>Send a Message</h3>

          <div className="field-wrap">
            <label>Internship Role of Interest</label>
            <div className="filter-pills" style={{ marginBottom: '0.2rem' }}>
              {internshipTracks.map((track) => (
                <button
                  key={track.id}
                  type="button"
                  className={`filter-btn ${selectedRole === track.title ? 'active' : ''}`}
                  style={{ padding: '0.35rem 0.78rem', fontSize: '0.77rem' }}
                  onClick={() => setSelectedRole(track.title)}
                >
                  {track.title}
                </button>
              ))}
            </div>
          </div>

          <div className="field-wrap">
            <label htmlFor="contact-name">Your Name</label>
            <input
              id="contact-name"
              type="text"
              className="light-input"
              placeholder="e.g. Recruiter / Teammate"
              value={form.name}
              onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
              required
            />
          </div>

          <div className="field-wrap">
            <label htmlFor="contact-email">Your Email</label>
            <input
              id="contact-email"
              type="email"
              className="light-input"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
              required
            />
          </div>

          <div className="field-wrap">
            <label htmlFor="contact-msg">Message</label>
            <textarea
              id="contact-msg"
              rows={3}
              className="light-input"
              placeholder="Tell me about an opportunity or project..."
              value={form.message}
              onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            <Send size={15} />
            <span>Send Email</span>
          </button>
        </form>
      </div>
    </section>
  );
}
