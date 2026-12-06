import { useEffect, useState } from 'react';
import { ArrowRight, BarChart3, BrainCircuit, Download, Eye, Layers, Sparkles } from 'lucide-react';
import amrutaImg from '../assets/amruta.jpg';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import ResumeModal from './ResumeModal';

const TRACK_ICONS = {
  'data-analysis': BarChart3,
  'full-stack': Layers,
  'machine-learning': BrainCircuit,
};

export default function PageHome({ onNavigate }) {
  const { personal, metrics, internshipTracks } = PORTFOLIO_DATA;
  const [roleIdx, setRoleIdx] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [activeTrackId, setActiveTrackId] = useState(internshipTracks[0].id);
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % personal.roles.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [personal.roles.length]);

  const handlePortraitMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: (-y * 10).toFixed(2), ry: (x * 10).toFixed(2) });
  };

  const activeTrack =
    internshipTracks.find((t) => t.id === activeTrackId) || internshipTracks[0];

  return (
    <div>
      <section className="home-stage" aria-label="Introduction">
        <div>
          <div className="live-badge">
            <span className="live-dot" />
            <span>{personal.availability}</span>
          </div>

          <h1 className="hero-heading">
            Hi, I&apos;m <span className="highlight-word">{personal.name}</span>
          </h1>

          <div className="role-chip" aria-live="polite">
            <Sparkles size={14} />
            <span>{personal.roles[roleIdx]}</span>
          </div>

          <p className="hero-summary">{personal.bio}</p>

          <div className="cta-group" style={{ marginBottom: '1.5rem' }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onNavigate('projects')}
            >
              <span>Explore Projects</span>
              <ArrowRight size={16} />
            </button>

            <button
              type="button"
              className="btn btn-soft"
              onClick={() => setResumeOpen(true)}
            >
              <Eye size={16} style={{ color: 'var(--indigo)' }} />
              <span>View Resume</span>
            </button>

            <a
              href="./Amruta_Kore_Resume.pdf"
              download="Amruta_Kore_Resume.pdf"
              className="btn btn-soft"
            >
              <Download size={16} style={{ color: 'var(--teal)' }} />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              className="btn btn-soft"
              onClick={() => onNavigate('contact')}
            >
              <span>Get in Touch</span>
            </button>
          </div>

          <div className="mini-stats">
            {metrics.map((metric) => (
              <div key={metric.label} className="mini-stat">
                <div className="mini-stat-val">{metric.value}</div>
                <div className="mini-stat-lbl">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div
          className="portrait-stage"
          onMouseMove={handlePortraitMove}
          onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
        >
          <div className="portrait-dashed-ring" aria-hidden="true" />
          <div className="portrait-orbit" aria-hidden="true" />
          <span className="portrait-gem portrait-gem-1" aria-hidden="true" />
          <span className="portrait-gem portrait-gem-2" aria-hidden="true" />

          <div
            className="portrait-ring"
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
          >
            <img src={amrutaImg} alt="Portrait of Amruta Kore" className="portrait-img" />
          </div>
        </div>
      </section>

      {/* Interactive Open-to-Internships Track Explorer */}
      <section className="tracks-showcase" aria-label="Target Internship Roles">
        <div>
          <div
            className="mono"
            style={{
              fontSize: '0.72rem',
              fontWeight: 700,
              color: 'var(--indigo)',
              marginBottom: '0.55rem',
            }}
          >
            OPEN TO INTERNSHIPS IN
          </div>

          <div className="track-selector-col" role="tablist" aria-label="Internship Tracks">
            {internshipTracks.map((track) => {
              const Icon = TRACK_ICONS[track.id] || Sparkles;
              const isActive = track.id === activeTrackId;
              return (
                <button
                  key={track.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`track-tab ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveTrackId(track.id)}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Icon size={15} />
                    <span>{track.title}</span>
                  </span>
                  <ArrowRight size={13} style={{ opacity: isActive ? 1 : 0.45 }} />
                </button>
              );
            })}
          </div>
        </div>

        <div className="track-detail-box" key={activeTrack.id}>
          <div>
            <h2 style={{ fontSize: '1.15rem', marginBottom: '0.3rem' }}>{activeTrack.headline}</h2>
            <p style={{ color: 'var(--ink-muted)', fontSize: '0.86rem', marginBottom: '0.7rem' }}>
              {activeTrack.summary}
            </p>

            <div className="tech-row" style={{ marginBottom: '0.7rem' }}>
              {activeTrack.tools.map((tool) => (
                <span key={tool} className="tech-chip">
                  {tool}
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
              <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--teal)', fontWeight: 600 }}>
                Proof: {activeTrack.proof}
              </span>
              <button
                type="button"
                className="pill-link"
                style={{ padding: '0.34rem 0.78rem', fontSize: '0.76rem' }}
                onClick={() => onNavigate(activeTrack.targetPage)}
              >
                <span>See Work</span>
                <ArrowRight size={13} />
              </button>
            </div>
          </div>

          <div className="track-visual-badge" aria-hidden="true">
            {activeTrack.id === 'data-analysis' && (
              <div className="mini-bars">
                <span className="mini-bar" style={{ height: '24px' }} />
                <span className="mini-bar" style={{ height: '42px' }} />
                <span className="mini-bar" style={{ height: '30px' }} />
                <span className="mini-bar" style={{ height: '50px' }} />
                <span className="mini-bar" style={{ height: '38px' }} />
              </div>
            )}

            {activeTrack.id === 'full-stack' && (
              <div className="stack-layers">
                <div className="stack-layer">React UI</div>
                <div className="stack-layer">FastAPI / JWT</div>
                <div className="stack-layer">Prisma · SQL</div>
              </div>
            )}

            {activeTrack.id === 'machine-learning' && (
              <div className="ml-nodes">
                <div className="ml-col">
                  <span className="ml-dot" />
                  <span className="ml-dot" />
                </div>
                <div className="ml-col">
                  <span className="ml-dot" style={{ background: 'var(--indigo)' }} />
                  <span className="ml-dot" style={{ background: 'var(--indigo)' }} />
                  <span className="ml-dot" style={{ background: 'var(--indigo)' }} />
                </div>
                <div className="ml-col">
                  <span className="ml-dot" style={{ background: 'var(--teal)' }} />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
