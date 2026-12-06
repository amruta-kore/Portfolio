import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const RIBBONS = ['ribbon-indigo', 'ribbon-teal', 'ribbon-amber', 'ribbon-coral'];

const SKILL_PROOF = {
  Python: 'Applied in Venura Tech ML Internship & Air Quality Analysis EDA.',
  Java: 'Used for Android app development at App Vishwa & core DSA problem solving.',
  JavaScript: 'Powers interactive frontend engineering in React & full-stack web apps.',
  SQL: 'Relational database querying across MySQL & PostgreSQL workflows.',
  'C / C++': 'Foundation for competitive programming (ICPC AlgoQueen AIR 594 & LeetCode).',
  HTML5: 'Semantic accessible web markup across full-stack & portfolio builds.',
  CSS3: 'Custom responsive design systems, aurora gradients, and frosted glass layouts.',
  React: 'Component architecture behind AnnaSetu UI & this interactive portfolio.',
  FastAPI: 'High-performance Python API backend development with schema validation.',
  Pydantic: 'Typed request/response data validation for Python backends.',
  'Bootstrap CSS': 'Responsive dashboard layouts built for AnnaSetu.',
  'Tailwind CSS': 'Utility-first styling in AnnaSetu Surplus Food Redistribution Platform.',
  'Prisma & MySQL': 'Type-safe ORM & relational persistence for AnnaSetu 11-state donations.',
  'Android Studio': 'Designed & shipped Women Safety Android App with one-tap SOS.',
  'Git & GitHub': 'Collaborative version control across food-share & Air-Quality-Analysis.',
  'Jupyter Notebook': 'Interactive data cleaning, EDA, and model experimentation.',
  'Visual Studio': 'Daily development environment for full-stack and systems work.',
  'Machine Learning': 'End-to-end Scikit-learn pipelines built at Venura Tech.',
  'Statistical Analysis': 'Pollution trend & correlation analysis on real air quality datasets.',
  PostgreSQL: 'Structured relational storage for analytical & web workloads.',
  'Pandas & NumPy': 'Data preprocessing & numerical transformations in Air Quality Analysis.',
  'Matplotlib & Seaborn': 'Multi-pollutant trend & distribution visualizations.',
  'Data Structures & Algorithms': '150+ LeetCode solved, HackerRank 5★ & ICPC AlgoQueen AIR 594.',
  'Object-Oriented Programming': 'Modular architecture across Java Android & Python ML codebases.',
  DBMS: 'Schema design, normalization & indexing for role-based systems.',
  'Computer Networks': 'RESTful API communication, JWT auth flows & HTTP protocols.',
  'Operating Systems': 'Process concurrency, memory fundamentals & systems engineering.',
};

export default function PageSkills() {
  const categories = ['All', ...PORTFOLIO_DATA.skills.map((g) => g.category)];
  const [selected, setSelected] = useState('All');
  const [activeSkill, setActiveSkill] = useState('Python');

  const visibleGroups =
    selected === 'All'
      ? PORTFOLIO_DATA.skills
      : PORTFOLIO_DATA.skills.filter((g) => g.category === selected);

  return (
    <section aria-label="Skills">
      <div className="page-head">
        <span className="page-kicker">04 · Technical Skills</span>
        <h2 className="page-title">Languages, Frameworks &amp; Core CS</h2>
        <p className="page-sub">
          Click any skill below to inspect where I have applied it across internships, projects,
          and competitive coding.
        </p>
      </div>

      {activeSkill && (
        <div
          className="glass-card"
          style={{
            padding: '0.95rem 1.25rem',
            marginBottom: '1.2rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            flexWrap: 'wrap',
            borderColor: 'var(--border-hover)',
          }}
        >
          <span className="tag-soft">
            <Sparkles size={13} />
            <span>{activeSkill}</span>
          </span>
          <span style={{ color: 'var(--ink-muted)', fontSize: '0.9rem', fontWeight: 500 }}>
            {SKILL_PROOF[activeSkill] || 'Applied across academic & engineering projects.'}
          </span>
        </div>
      )}

      <div className="filter-pills">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`filter-btn ${selected === cat ? 'active' : ''}`}
            onClick={() => setSelected(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="glass-grid-2">
        {visibleGroups.map((group, idx) => (
          <article key={group.category} className="glass-card">
            <div className={`card-ribbon ${RIBBONS[idx % RIBBONS.length]}`} />

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '1rem',
              }}
            >
              <h3 style={{ fontSize: '1.22rem' }}>{group.category}</h3>
              <span className="tag-soft mono">{group.items.length} skills</span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(175px, 1fr))',
                gap: '0.65rem',
              }}
            >
              {group.items.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setActiveSkill(item.name)}
                  className={`skill-pill-btn ${activeSkill === item.name ? 'active' : ''}`}
                >
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--ink)' }}>
                    {item.name}
                  </div>
                  <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-soft)', marginTop: '0.15rem' }}>
                    {item.level}
                  </div>
                </button>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
