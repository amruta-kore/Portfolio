import { useEffect } from 'react';
import { X } from 'lucide-react';

export default function CertificateModal({ certificate, onClose }) {
  useEffect(() => {
    if (!certificate) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [certificate, onClose]);

  if (!certificate) return null;

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
      onClick={onClose}
    >
      <div
        className="modal-card"
        style={{ width: 'min(820px, 100%)', padding: '1.35rem' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '1rem',
            marginBottom: '1rem',
          }}
        >
          <div>
            <h3 id="cert-modal-title" style={{ fontSize: '1.22rem' }}>
              {certificate.title}
            </h3>
            {certificate.subtitle && (
              <p style={{ color: 'var(--ink-muted)', fontSize: '0.85rem', marginTop: '0.2rem' }}>
                {certificate.subtitle}
              </p>
            )}
          </div>

          <button
            type="button"
            className="pill-link"
            aria-label="Close certificate preview"
            onClick={onClose}
            style={{ padding: '0.45rem' }}
          >
            <X size={18} />
          </button>
        </div>

        <div
          style={{
            borderRadius: '16px',
            overflow: 'hidden',
            border: '1px solid var(--border)',
            background: '#f8fafc',
            display: 'grid',
            placeItems: 'center',
            padding: '0.5rem',
          }}
        >
          <img
            src={certificate.image}
            alt={certificate.title}
            style={{
              maxWidth: '100%',
              maxHeight: '68vh',
              width: 'auto',
              height: 'auto',
              objectFit: 'contain',
              borderRadius: '10px',
              display: 'block',
            }}
          />
        </div>
      </div>
    </div>
  );
}
