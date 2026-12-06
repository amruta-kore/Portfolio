import { useEffect, useState } from 'react';
import { Briefcase, Cpu, FolderGit2, Home, Mail, Trophy } from 'lucide-react';
import { FloatingDock, TopHeader } from './components/FloatingDock';
import PageHome from './components/PageHome';
import PageExperience from './components/PageExperience';
import PageProjects from './components/PageProjects';
import PageSkills from './components/PageSkills';
import PageAwards from './components/PageAwards';
import PageContact from './components/PageContact';

const PAGES = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'skills', label: 'Skills', icon: Cpu },
  { id: 'awards', label: 'Awards', icon: Trophy },
  { id: 'contact', label: 'Contact', icon: Mail },
];

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [mood, setMood] = useState(() => localStorage.getItem('portfolio-mood') || 'indigo');
  const [toast, setToast] = useState('');

  useEffect(() => {
    document.documentElement.setAttribute('data-mood', mood);
    localStorage.setItem('portfolio-mood', mood);
  }, [mood]);

  useEffect(() => {
    const onMove = (e) => {
      const x = `${Math.round((e.clientX / window.innerWidth) * 100)}%`;
      const y = `${Math.round((e.clientY / window.innerHeight) * 100)}%`;
      document.documentElement.style.setProperty('--mx', x);
      document.documentElement.style.setProperty('--my', y);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2800);
  };

  return (
    <>
      <div className="aurora-bg" aria-hidden="true" />
      <div className="aurora-dots" aria-hidden="true" />
      <div className="aurora-shapes" aria-hidden="true">
        <span className="geo-ring geo-ring-1" />
        <span className="geo-ring geo-ring-2" />
      </div>

      <TopHeader onSelectPage={setActivePage} mood={mood} onChangeMood={setMood} />

      <main className="stage-wrap" key={activePage}>
        {activePage === 'home' && <PageHome onNavigate={setActivePage} />}
        {activePage === 'experience' && <PageExperience />}
        {activePage === 'projects' && <PageProjects />}
        {activePage === 'skills' && <PageSkills />}
        {activePage === 'awards' && <PageAwards />}
        {activePage === 'contact' && <PageContact onNotify={showToast} />}
      </main>

      <FloatingDock pages={PAGES} activePage={activePage} onSelectPage={setActivePage} />

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </>
  );
}
