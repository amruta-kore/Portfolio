import { useState } from 'react';
import {
  Award,
  CheckCircle2,
  Code2,
  ExternalLink,
  FileBadge2,
  PartyPopper,
  Sparkles,
  Terminal,
  Trophy,
  Users,
  Zap,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import CertificateModal from './CertificateModal';

const ICONS = {
  trophy: Trophy,
  award: Award,
  zap: Zap,
  code: Code2,
  sparkles: Sparkles,
  check: CheckCircle2,
};

const TAG_CLASSES = ['', 'tag-teal', 'tag-coral', 'tag-amber'];
const CONFETTI_COLORS = ['#4f46e5', '#0d9488', '#e11d48', '#d97706', '#6366f1', '#14b8a6'];

export default function PageAwards() {
  const [activeCert, setActiveCert] = useState(null);
  const [confetti, setConfetti] = useState([]);
  const { personal } = PORTFOLIO_DATA;

  const triggerCelebration = () => {
    const pieces = Array.from({ length: 28 }, (_, i) => ({
      id: `${Date.now()}-${i}`,
      left: `${15 + Math.random() * 70}%`,
      tx: `${Math.round((Math.random() - 0.5) * 320)}px`,
      ty: `${Math.round(160 + Math.random() * 280)}px`,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    }));
    setConfetti(pieces);
    setTimeout(() => setConfetti([]), 1500);
  };

  return (
    <section aria-label="Achievements and Leadership">
      {confetti.length > 0 && (
        <div className="confetti-layer" aria-hidden="true">
          {confetti.map((piece) => (
            <span
              key={piece.id}
              className="confetti-piece"
              style={{
                left: piece.left,
                backgroundColor: piece.color,
                '--tx': piece.tx,
                '--ty': piece.ty,
              }}
            />
          ))}
        </div>
      )}

      <div
        className="page-head"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: '1rem',
        }}
      >
        <div>
          <span className="page-kicker">05 · Achievements &amp; Leadership</span>
          <h2 className="page-title">Awards, Rankings &amp; Mentorship</h2>
          <p className="page-sub">
            Verified certificates, coding profiles, competitions, and student technical leadership.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
          <button
            type="button"
            className="btn btn-soft"
            style={{ padding: '0.55rem 0.95rem', fontSize: '0.82rem' }}
            onClick={triggerCelebration}
          >
            <PartyPopper size={15} style={{ color: 'var(--coral)' }} />
            <span>Celebrate Wins</span>
          </button>
          <a
            href={personal.leetcode}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary"
            style={{ padding: '0.55rem 1rem', fontSize: '0.82rem' }}
          >
            <Code2 size={15} />
            <span>LeetCode (@algo_buddy)</span>
            <ExternalLink size={13} />
          </a>
          <a
            href={personal.hackerrank}
            target="_blank"
            rel="noreferrer"
            className="btn btn-soft"
            style={{ padding: '0.55rem 1rem', fontSize: '0.82rem' }}
          >
            <Terminal size={15} style={{ color: 'var(--teal)' }} />
            <span>HackerRank (5★)</span>
            <ExternalLink size={13} />
          </a>
        </div>
      </div>

      <div className="glass-grid-3" style={{ marginBottom: '1.35rem' }}>
        {PORTFOLIO_DATA.achievements.map((item, idx) => {
          const Icon = ICONS[item.icon] || Award;
          return (
            <article
              key={item.title}
              className="glass-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '0.9rem',
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '0.85rem',
                  }}
                >
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '12px',
                      display: 'grid',
                      placeItems: 'center',
                      background: 'var(--indigo-soft)',
                      color: 'var(--indigo)',
                    }}
                  >
                    <Icon size={19} />
                  </div>
                  <span className={`tag-soft ${TAG_CLASSES[idx % TAG_CLASSES.length]}`}>
                    {item.tag}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.05rem', marginBottom: '0.35rem' }}>{item.title}</h3>
                <p style={{ color: 'var(--ink-muted)', fontSize: '0.88rem' }}>{item.detail}</p>
              </div>

              {(item.certificate || item.links) && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                  {item.certificate && (
                    <button
                      type="button"
                      className="btn btn-primary"
                      style={{ padding: '0.44rem 0.85rem', fontSize: '0.77rem' }}
                      onClick={() => setActiveCert(item.certificate)}
                    >
                      <FileBadge2 size={14} />
                      <span>{item.certificate.buttonLabel}</span>
                    </button>
                  )}

                  {item.links?.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-soft"
                      style={{ padding: '0.44rem 0.82rem', fontSize: '0.77rem' }}
                    >
                      <ExternalLink size={13} />
                      <span>{link.label}</span>
                    </a>
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </div>

      <div className="glass-grid-2">
        {PORTFOLIO_DATA.leadership.map((lead, idx) => (
          <article key={lead.role} className="glass-card">
            <div className={`card-ribbon ${idx === 0 ? 'ribbon-teal' : 'ribbon-amber'}`} />
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.5rem',
                flexWrap: 'wrap',
                marginBottom: '0.45rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Users size={18} style={{ color: 'var(--teal)' }} />
                <h3 style={{ fontSize: '1.18rem' }}>{lead.role}</h3>
              </div>
              <span className="tag-soft tag-teal">{lead.impact}</span>
            </div>

            <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--indigo)', marginBottom: '0.35rem' }}>
              {lead.org}
            </div>
            <p style={{ color: 'var(--ink-muted)', fontSize: '0.9rem' }}>{lead.description}</p>
          </article>
        ))}
      </div>

      <CertificateModal certificate={activeCert} onClose={() => setActiveCert(null)} />
    </section>
  );
}
