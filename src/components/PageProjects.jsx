import { useEffect, useState } from 'react';
import { Activity, ExternalLink, FileBadge2, Layers, Play, RotateCcw, ShieldCheck, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import CertificateModal from './CertificateModal';

const CATEGORIES = ['All', 'Full-Stack', 'Android', 'Data & ML'];

export default function PageProjects() {
  const [filter, setFilter] = useState('All');
  const [modalProject, setModalProject] = useState(null);
  const [modalTab, setModalTab] = useState('modules');
  const [simStep, setSimStep] = useState(0);
  const [activeCert, setActiveCert] = useState(null);

  useEffect(() => {
    if (!modalProject) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setModalProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalProject]);

  const openArchitecture = (project) => {
    setModalProject(project);
    setModalTab('modules');
    setSimStep(0);
  };

  const visible =
    filter === 'All'
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter((p) => p.category === filter);

  const ribbons = ['ribbon-indigo', 'ribbon-coral', 'ribbon-teal'];
  const lifecycleStates = modalProject?.architecture?.lifecycleStates || [];
  const simPct = lifecycleStates.length > 1 ? Math.round((simStep / (lifecycleStates.length - 1)) * 100) : 0;

  return (
    <section aria-label="Projects">
      <div className="page-head">
        <span className="page-kicker">03 · Featured Projects</span>
        <h2 className="page-title">Builds &amp; Real-World Systems</h2>
        <p className="page-sub">
          Socially impactful full-stack software, mobile safety engineering, and data analysis with
          interactive architecture walkthroughs and GitHub repositories.
        </p>
      </div>

      <div className="filter-pills">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`filter-btn ${filter === cat ? 'active' : ''}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="glass-grid-3">
        {visible.map((project, idx) => {
          const isFeatured = filter === 'All' && idx === 0;
          return (
            <article
              key={project.id}
              className={`glass-card ${isFeatured ? 'project-featured' : ''}`}
              style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1.1rem' }}
            >
              <div>
                <div className={`card-ribbon ${ribbons[idx % ribbons.length]}`} />

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '0.4rem',
                    marginBottom: '0.75rem',
                  }}
                >
                  <span className="tag-soft">{project.badge}</span>
                  <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-soft)' }}>
                    {project.period}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.22rem', marginBottom: '0.45rem' }}>{project.title}</h3>
                <p style={{ color: 'var(--ink-muted)', fontSize: '0.89rem' }}>{project.description}</p>

                {project.id === 'annasetu' && (
                  <div className="visual-stage" aria-label="AnnaSetu 4-role ecosystem preview">
                    <div className="eco-grid">
                      <div className="eco-node">
                        Restaurants
                        <span>FSSAI Timers</span>
                      </div>
                      <div className="eco-node">
                        Verified NGOs
                        <span>Masked GPS</span>
                      </div>
                      <div className="eco-node">
                        Couriers
                        <span>Dual-OTP</span>
                      </div>
                      <div className="eco-node">
                        Admins
                        <span>11-State Audit</span>
                      </div>
                    </div>
                  </div>
                )}

                {project.id === 'women-safety-app' && (
                  <div className="visual-stage" aria-label="Women Safety SOS signal preview">
                    <div className="sos-radar">
                      <span className="sos-ring sos-ring-1" />
                      <span className="sos-ring sos-ring-2" />
                      <span className="sos-ring sos-ring-3" />
                      <span className="sos-core">1-TAP SOS · LIVE GPS</span>
                    </div>
                  </div>
                )}

                {project.hasChartPreview && (
                  <div className="visual-stage">
                    <div
                      className="mono"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.35rem',
                        fontSize: '0.7rem',
                        color: 'var(--teal)',
                        marginBottom: '0.35rem',
                      }}
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                        <Activity size={13} />
                        <span>Illustrative EDA Trend</span>
                      </span>
                      <span style={{ color: 'var(--indigo)' }}>PM2.5 / AQI</span>
                    </div>
                    <svg viewBox="0 0 280 62" width="100%" height="58" aria-label="Illustrative air quality trend">
                      <defs>
                        <linearGradient id="lightAqi" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#0d9488" stopOpacity="0.3" />
                          <stop offset="100%" stopColor="#0d9488" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <line x1="0" y1="20" x2="280" y2="20" stroke="rgba(15,23,42,0.06)" strokeDasharray="3 3" />
                      <line x1="0" y1="40" x2="280" y2="40" stroke="rgba(15,23,42,0.06)" strokeDasharray="3 3" />
                      <path
                        d="M0 46 Q35 18 70 30 T140 18 T210 36 T280 12 L280 62 L0 62 Z"
                        fill="url(#lightAqi)"
                      />
                      <path
                        d="M0 46 Q35 18 70 30 T140 18 T210 36 T280 12"
                        fill="none"
                        stroke="#0d9488"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />
                      <path
                        d="M0 52 Q45 34 95 40 T190 32 T280 26"
                        fill="none"
                        stroke="#4f46e5"
                        strokeWidth="1.7"
                        strokeDasharray="4 4"
                      />
                    </svg>
                  </div>
                )}

                <ul className="clean-list">
                  {project.highlights.slice(0, isFeatured ? 3 : 2).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

            <div>
              <div className="tech-row" style={{ marginBottom: '1rem' }}>
                {project.stack.map((tech) => (
                  <span key={tech} className="tech-chip">
                    {tech}
                  </span>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {project.architecture && (
                  <button
                    type="button"
                    className="btn btn-primary"
                    style={{ padding: '0.48rem 0.88rem', fontSize: '0.78rem' }}
                    onClick={() => openArchitecture(project)}
                  >
                    <Layers size={14} />
                    <span>Architecture</span>
                  </button>
                )}

                {project.certificate && (
                  <button
                    type="button"
                    className="btn btn-soft"
                    style={{ padding: '0.48rem 0.88rem', fontSize: '0.78rem' }}
                    onClick={() => setActiveCert(project.certificate)}
                  >
                    <FileBadge2 size={14} style={{ color: 'var(--amber)' }} />
                    <span>{project.certificate.buttonLabel}</span>
                  </button>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                    style={{ padding: '0.48rem 0.88rem', fontSize: '0.78rem' }}
                  >
                    <ExternalLink size={14} />
                    <span>Live Demo</span>
                  </a>
                )}

                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-soft"
                  style={{ padding: '0.48rem 0.88rem', fontSize: '0.78rem' }}
                >
                  <ExternalLink size={14} />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </article>
          );
        })}
      </div>

      {modalProject && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={() => setModalProject(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '0.85rem' }}>
              <div>
                <span className="tag-soft" style={{ marginBottom: '0.45rem' }}>
                  {modalProject.badge}
                </span>
                <h3 id="modal-title" style={{ fontSize: '1.4rem' }}>
                  {modalProject.title}
                </h3>
              </div>

              <button
                type="button"
                className="pill-link"
                aria-label="Close modal"
                onClick={() => setModalProject(null)}
                style={{ padding: '0.45rem' }}
              >
                <X size={18} />
              </button>
            </div>

            {lifecycleStates.length > 0 && (
              <div className="filter-pills" style={{ marginBottom: '1rem' }}>
                <button
                  type="button"
                  className={`filter-btn ${modalTab === 'modules' ? 'active' : ''}`}
                  onClick={() => setModalTab('modules')}
                >
                  System Modules
                </button>
                <button
                  type="button"
                  className={`filter-btn ${modalTab === 'simulator' ? 'active' : ''}`}
                  onClick={() => setModalTab('simulator')}
                >
                  Interactive Lifecycle Simulator
                </button>
              </div>
            )}

            {modalTab === 'modules' && (
              <>
                <ul className="clean-list" style={{ marginBottom: '1.15rem' }}>
                  {modalProject.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>

                {modalProject.architecture?.roles && (
                  <div style={{ marginBottom: '1.15rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.65rem', fontWeight: 700 }}>
                      <ShieldCheck size={16} style={{ color: 'var(--indigo)' }} />
                      <span>System Modules</span>
                    </div>
                    <div className="glass-grid-2" style={{ gap: '0.75rem' }}>
                      {modalProject.architecture.roles.map((r) => (
                        <div
                          key={r.name}
                          style={{
                            padding: '0.8rem',
                            borderRadius: '14px',
                            background: 'var(--surface-soft)',
                            border: '1px solid var(--border)',
                          }}
                        >
                          <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--indigo)' }}>
                            {r.name}
                          </div>
                          <div style={{ color: 'var(--ink-muted)', fontSize: '0.82rem', marginTop: '0.2rem' }}>
                            {r.detail}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}

            {modalTab === 'simulator' && lifecycleStates.length > 0 && (
              <div
                style={{
                  padding: '1rem',
                  borderRadius: '16px',
                  background: 'var(--surface-soft)',
                  border: '1px solid var(--border)',
                  marginBottom: '1.2rem',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.7rem' }}>
                  <div>
                    <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--indigo)', fontWeight: 600 }}>
                      STATE {simStep + 1} OF {lifecycleStates.length} · {simPct}% COMPLETE
                    </div>
                    <div style={{ fontWeight: 700, fontSize: '1.08rem', marginTop: '0.1rem' }}>
                      {lifecycleStates[simStep]}
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.45rem' }}>
                    <button
                      type="button"
                      className="btn btn-primary"
                      style={{ padding: '0.42rem 0.85rem', fontSize: '0.78rem' }}
                      onClick={() => setSimStep((prev) => (prev + 1) % lifecycleStates.length)}
                    >
                      <Play size={13} />
                      <span>{simStep === lifecycleStates.length - 1 ? 'Restart' : 'Next State'}</span>
                    </button>
                    <button
                      type="button"
                      className="btn btn-soft"
                      style={{ padding: '0.42rem 0.72rem', fontSize: '0.78rem' }}
                      onClick={() => setSimStep(0)}
                      aria-label="Reset lifecycle simulator"
                    >
                      <RotateCcw size={13} />
                    </button>
                  </div>
                </div>

                <div style={{ height: '7px', borderRadius: '999px', background: 'rgba(15, 23, 42, 0.08)', overflow: 'hidden', marginBottom: '0.85rem' }}>
                  <div
                    style={{
                      width: `${simPct}%`,
                      height: '100%',
                      background: 'linear-gradient(90deg, var(--indigo), var(--teal))',
                      transition: 'width 260ms var(--ease)',
                    }}
                  />
                </div>

                <div className="flow-track">
                  {lifecycleStates.map((state, i) => {
                    const isDone = i <= simStep;
                    const isCurrent = i === simStep;
                    return (
                      <button
                        key={state}
                        type="button"
                        onClick={() => setSimStep(i)}
                        className="flow-pill"
                        style={{
                          border: isCurrent ? '1px solid var(--indigo)' : '1px solid transparent',
                          background: isCurrent
                            ? 'var(--indigo)'
                            : isDone
                              ? 'var(--teal-soft)'
                              : '#ffffff',
                          color: isCurrent ? '#ffffff' : 'var(--ink)',
                        }}
                      >
                        <strong>{i + 1}.</strong>
                        <span>{state}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem', flexWrap: 'wrap' }}>
              {modalProject.certificate && (
                <button
                  type="button"
                  className="btn btn-soft"
                  style={{ padding: '0.52rem 1rem', fontSize: '0.82rem' }}
                  onClick={() => {
                    const cert = modalProject.certificate;
                    setModalProject(null);
                    setActiveCert(cert);
                  }}
                >
                  <FileBadge2 size={14} style={{ color: 'var(--amber)' }} />
                  <span>{modalProject.certificate.buttonLabel}</span>
                </button>
              )}
              {modalProject.liveUrl && (
                <a
                  href={modalProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                  style={{ padding: '0.52rem 1rem', fontSize: '0.82rem' }}
                >
                  <ExternalLink size={14} />
                  <span>Live Demo</span>
                </a>
              )}
              <a
                href={modalProject.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
                style={{ padding: '0.52rem 1rem', fontSize: '0.82rem' }}
              >
                <ExternalLink size={14} />
                <span>Open Repository</span>
              </a>
              <button
                type="button"
                className="btn btn-soft"
                style={{ padding: '0.52rem 1rem', fontSize: '0.82rem' }}
                onClick={() => setModalProject(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <CertificateModal certificate={activeCert} onClose={() => setActiveCert(null)} />
    </section>
  );
}
