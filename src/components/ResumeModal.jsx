import { useEffect } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';

export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="modal-card"
        style={{ width: 'min(900px, 100%)', padding: '1.25rem' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
            flexWrap: 'wrap',
            marginBottom: '0.9rem',
          }}
        >
          <div>
            <h3 id="resume-modal-title" style={{ fontSize: '1.2rem' }}>
              Amruta Kore — Resume
            </h3>
            <p style={{ color: 'var(--ink-muted)', fontSize: '0.82rem' }}>
              Android Developer · ML Engineer · Full-Stack Developer
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <a
              href="./Amruta_Kore_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="btn btn-soft"
              style={{ padding: '0.45rem 0.9rem', fontSize: '0.78rem' }}
            >
              <ExternalLink size={14} />
              <span>Open in Tab</span>
            </a>

            <a
              href="./Amruta_Kore_Resume.pdf"
              download="Amruta_Kore_Resume.pdf"
              className="btn btn-primary"
              style={{ padding: '0.45rem 0.9rem', fontSize: '0.78rem' }}
            >
              <Download size={14} />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              className="pill-link"
              aria-label="Close resume viewer"
              onClick={onClose}
              style={{ padding: '0.45rem' }}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div
          style={{
            borderRadius: '14px',
            overflow: 'hidden',
            border: '1px solid var(--border)',
            background: '#f8fafc',
            height: 'min(72vh, 720px)',
          }}
        >
          <iframe
            src="./Amruta_Kore_Resume.pdf#view=FitH"
            title="Amruta Kore Resume PDF"
            style={{ width: '100%', height: '100%', border: 'none', display: 'block' }}
          />
        </div>
      </div>
    </div>
  );
}
