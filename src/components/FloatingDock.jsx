import { Code2, Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const MOODS = [
  { id: 'indigo', label: 'Indigo Sky', color: '#4f46e5' },
  { id: 'rose', label: 'Rose Quartz', color: '#db2777' },
  { id: 'sage', label: 'Sage Mint', color: '#059669' },
];

export function TopHeader({ onSelectPage, mood, onChangeMood }) {
  const { personal } = PORTFOLIO_DATA;

  return (
    <header className="top-header">
      <button
        type="button"
        className="brand-pill"
        onClick={() => onSelectPage('home')}
        style={{ border: '1px solid var(--border)' }}
      >
        <span className="brand-dot">{personal.initials}</span>
        <span>{personal.name}</span>
      </button>

      <div className="header-links" style={{ flexWrap: 'wrap', justifyContent: 'flex-end' }}>
        <div className="mood-picker" role="group" aria-label="Color mood">
          {MOODS.map((m) => (
            <button
              key={m.id}
              type="button"
              className={`mood-dot ${mood === m.id ? 'active' : ''}`}
              style={{ backgroundColor: m.color }}
              title={`Theme: ${m.label}`}
              aria-label={`Switch theme to ${m.label}`}
              onClick={() => onChangeMood(m.id)}
            />
          ))}
        </div>

        <a
          href={personal.github}
          target="_blank"
          rel="noreferrer"
          className="pill-link"
          aria-label="GitHub"
        >
          <Github size={15} />
          <span className="link-label">GitHub</span>
        </a>
        <a
          href={personal.linkedin}
          target="_blank"
          rel="noreferrer"
          className="pill-link"
          aria-label="LinkedIn"
        >
          <Linkedin size={15} />
          <span className="link-label">LinkedIn</span>
        </a>
        <a
          href={personal.leetcode}
          target="_blank"
          rel="noreferrer"
          className="pill-link"
          aria-label="LeetCode"
        >
          <Code2 size={15} style={{ color: 'var(--amber)' }} />
          <span className="link-label">LeetCode</span>
        </a>
        <a
          href={personal.hackerrank}
          target="_blank"
          rel="noreferrer"
          className="pill-link"
          aria-label="HackerRank"
        >
          <Terminal size={15} style={{ color: 'var(--teal)' }} />
          <span className="link-label">HackerRank</span>
        </a>
        <a href={`mailto:${personal.email}`} className="pill-link" aria-label="Email">
          <Mail size={15} />
          <span className="link-label">Email</span>
        </a>
      </div>
    </header>
  );
}

export function FloatingDock({ pages, activePage, onSelectPage }) {
  return (
    <div className="dock-wrap">
      <nav className="floating-dock" aria-label="Portfolio Navigation">
        {pages.map((page) => {
          const Icon = page.icon;
          const isActive = page.id === activePage;
          return (
            <button
              key={page.id}
              type="button"
              className={`dock-item ${isActive ? 'active' : ''}`}
              onClick={() => onSelectPage(page.id)}
              aria-current={isActive ? 'page' : undefined}
              title={page.label}
            >
              <Icon size={16} />
              <span>{page.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
