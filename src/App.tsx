import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar, type PageId } from './components/Navbar';
import { CharterPage } from './pages/CharterPage';
import { GovernancePage } from './pages/GovernancePage';
import { OverviewPage } from './pages/OverviewPage';
import { PillarsPage } from './pages/PillarsPage';
import { ProjectsPage } from './pages/ProjectsPage';

const VALID_PAGES: PageId[] = [
  'overview',
  'pillars',
  'projects',
  'governance',
  'charter',
];

function getInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'overview';
}

export function App() {
  const [activePage, setActivePage] = useState<PageId>(getInitialPage);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getInitialPage());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    window.location.hash = page === 'overview' ? '' : page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar activePage={activePage} onNavigate={handleNavigate} />
      <main style={{ flex: 1 }}>
        {activePage === 'overview' && <OverviewPage onNavigate={handleNavigate} />}
        {activePage === 'pillars' && <PillarsPage />}
        {activePage === 'projects' && <ProjectsPage />}
        {activePage === 'governance' && <GovernancePage />}
        {activePage === 'charter' && <CharterPage />}
      </main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
