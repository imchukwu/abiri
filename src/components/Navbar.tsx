import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ABIRI_META } from '../data/charterData';

export type PageId =
  | 'overview'
  | 'pillars'
  | 'projects'
  | 'researchers'
  | 'governance'
  | 'charter'
  | 'contact';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'pillars', label: 'Research Pillars' },
  { id: 'projects', label: 'Ongoing Research' },
  { id: 'researchers', label: 'Researchers' },
  { id: 'governance', label: 'Governance' },
  { id: 'charter', label: 'Full Charter' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <button
          type="button"
          className="brand-btn"
          onClick={() => handleSelect('overview')}
          aria-label="ABIRI Home"
        >
          <svg
            className="brand-mark"
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <rect width="64" height="64" rx="14" fill="#14181F" />
            <circle
              cx="32"
              cy="32"
              r="21"
              stroke="#B84A27"
              strokeWidth="2.2"
              strokeDasharray="4 3"
            />
            <circle cx="32" cy="32" r="14" stroke="#E8E4DA" strokeWidth="2" />
            <path
              d="M22 36c0-5.523 4.477-10 10-10s10 4.477 10 10"
              stroke="#C88A2E"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M27 39c0-2.761 2.239-5 5-5s5 2.239 5 5"
              stroke="#E8E4DA"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="32" cy="32" r="2.5" fill="#B84A27" />
          </svg>
          <span className="brand-text">
            <span className="brand-acronym">{ABIRI_META.acronym}</span>
            <span className="brand-sub">{ABIRI_META.fullName}</span>
          </span>
        </button>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-link ${activePage === item.id ? 'active' : ''}`}
              onClick={() => handleSelect(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}>
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`nav-link ${activePage === item.id ? 'active' : ''}`}
            style={{ textAlign: 'left', width: '100%' }}
            onClick={() => handleSelect(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
    </header>
  );
}
