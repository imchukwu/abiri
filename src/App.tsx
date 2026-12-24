import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar, type PageId } from './components/Navbar';
import { CharterPage } from './pages/CharterPage';
import { ContactPage } from './pages/ContactPage';
import { GovernancePage } from './pages/GovernancePage';
import { OverviewPage } from './pages/OverviewPage';
import { PillarsPage } from './pages/PillarsPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ResearchersPage } from './pages/ResearchersPage';

const VALID_PAGES: PageId[] = [
  'overview',
  'pillars',
  'projects',
  'researchers',
  'governance',
  'charter',
  'contact',
];

function getPageFromPath(pathname: string): PageId {
  const base = import.meta.env.BASE_URL || '/';
  const normalized = pathname.startsWith(base)
    ? pathname.slice(base.length)
    : pathname.replace(/^\/+/, '');
  const segment = normalized.split('/')[0] as PageId;
  return VALID_PAGES.includes(segment) ? segment : 'overview';
}

function getPathForPage(page: PageId): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return page === 'overview' ? normalizedBase : `${normalizedBase}${page}`;
}

export function App() {
  const [activePage, setActivePage] = useState<PageId>(() =>
    getPageFromPath(window.location.pathname)
  );

  useEffect(() => {
    const onPopState = () => {
      setActivePage(getPageFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    const nextPath = getPathForPage(page);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({ page }, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar activePage={activePage} onNavigate={handleNavigate} />
      <main style={{ flex: 1 }}>
        {activePage === 'overview' && <OverviewPage onNavigate={handleNavigate} />}
        {activePage === 'pillars' && <PillarsPage />}
        {activePage === 'projects' && <ProjectsPage />}
        {activePage === 'researchers' && <ResearchersPage onNavigate={handleNavigate} />}
        {activePage === 'governance' && <GovernancePage />}
        {activePage === 'charter' && <CharterPage />}
        {activePage === 'contact' && <ContactPage />}
      </main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
