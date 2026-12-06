import { useState } from 'react';
import { BrainCircuit, FileBadge2, GraduationCap, Smartphone } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import CertificateModal from './CertificateModal';

export default function PageExperience() {
  const [activeCert, setActiveCert] = useState(null);

  return (
    <section aria-label="Experience and Education">
      <div className="page-head">
        <span className="page-kicker">02 · Experience &amp; Education</span>
        <h2 className="page-title">Internships &amp; Academic Journey</h2>
        <p className="page-sub">
          Practical engineering experience across Android mobile apps and Machine Learning, with
          verified internship certificates.
        </p>
      </div>

      <div className="glass-grid-2" style={{ marginBottom: '1.35rem' }}>
        {PORTFOLIO_DATA.experiences.map((exp, idx) => (
          <article
            key={exp.id}
            className="glass-card"
            style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1rem' }}
          >
            <div>
              <div className={`card-ribbon ${idx === 0 ? 'ribbon-indigo' : 'ribbon-teal'}`} />

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                  marginBottom: '0.85rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '12px',
                      display: 'grid',
                      placeItems: 'center',
                      background: idx === 0 ? 'var(--indigo-soft)' : 'var(--teal-soft)',
                      color: idx === 0 ? 'var(--indigo)' : 'var(--teal)',
                    }}
                  >
                    {idx === 0 ? <Smartphone size={20} /> : <BrainCircuit size={20} />}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.22rem' }}>{exp.role}</h3>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--indigo)' }}>
                      {exp.company}
                    </div>
                  </div>
                </div>

                <span className={`tag-soft ${idx === 1 ? 'tag-teal' : ''}`}>{exp.type}</span>
              </div>

              <p style={{ color: 'var(--ink-muted)', fontSize: '0.92rem' }}>{exp.summary}</p>

              <div className="pipeline-strip" aria-label="Internship workflow">
                {(idx === 0
                  ? ['Android UI', '→', '1-Tap SOS', '→', 'Live GPS', '→', 'Empowerment Hub']
                  : ['Raw Data', '→', 'EDA & Cleaning', '→', 'Features', '→', 'Scikit-learn']
                ).map((step, sIdx) =>
                  step === '→' ? (
                    <span key={`${exp.id}-arr-${sIdx}`} style={{ color: 'var(--indigo)', fontWeight: 700 }}>
                      →
                    </span>
                  ) : (
                    <span key={step} className="pipeline-step">
                      {step}
                    </span>
                  )
                )}
              </div>

              <ul className="clean-list">
                {exp.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>

            <div>
              <div className="tech-row" style={{ marginBottom: exp.certificate ? '1rem' : 0 }}>
                {exp.stack.map((tech) => (
                  <span key={tech} className="tech-chip">
                    {tech}
                  </span>
                ))}
              </div>

              {exp.certificate && (
                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ padding: '0.52rem 1rem', fontSize: '0.82rem' }}
                  onClick={() => setActiveCert(exp.certificate)}
                >
                  <FileBadge2 size={15} />
                  <span>{exp.certificate.buttonLabel}</span>
                </button>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="glass-grid-2">
        {PORTFOLIO_DATA.education.map((edu, idx) => (
          <article key={edu.degree} className="glass-card">
            <div className={`card-ribbon ${idx === 0 ? 'ribbon-amber' : 'ribbon-coral'}`} />
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                gap: '0.5rem',
                flexWrap: 'wrap',
                marginBottom: '0.45rem',
              }}
            >
              <span className="tag-soft tag-amber">
                <GraduationCap size={14} />
                <span>{edu.period}</span>
              </span>
              <span className="tag-soft tag-teal mono">{edu.score}</span>
            </div>
            <h3 style={{ fontSize: '1.15rem', marginBottom: '0.25rem' }}>{edu.degree}</h3>
            <p style={{ color: 'var(--ink-muted)', fontSize: '0.88rem' }}>{edu.institution}</p>
            <ul className="clean-list">
              {edu.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <CertificateModal certificate={activeCert} onClose={() => setActiveCert(null)} />
    </section>
  );
}
