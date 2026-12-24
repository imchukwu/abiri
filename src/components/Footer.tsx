import { ABIRI_META } from '../data/charterData';
import type { PageId } from './Navbar';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div
              className="font-mono"
              style={{ fontSize: '0.9rem', letterSpacing: '0.08em', fontWeight: 600 }}
            >
              {ABIRI_META.acronym}
            </div>
            <p
              className="font-serif"
              style={{ fontSize: '1.45rem', marginTop: 8, color: '#F4F1EA' }}
            >
              {ABIRI_META.fullName}
            </p>
            <p
              style={{
                fontSize: '0.9rem',
                color: 'var(--ink-on-dark-muted)',
                marginTop: 12,
                maxWidth: '46ch',
                lineHeight: 1.65,
              }}
            >
              An independent research initiative advancing trustworthy biometrics, secure
              digital identity, and responsible artificial intelligence with a focus on
              African societies.
            </p>
          </div>

          <div>
            <div
              className="font-mono"
              style={{
                fontSize: '0.72rem',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: '#C88A2E',
                marginBottom: 14,
              }}
            >
              Navigation
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {(
                [
                  ['overview', 'Overview & Mandate'],
                  ['pillars', 'Five Research Pillars'],
                  ['projects', 'Ongoing Research'],
                  ['researchers', 'Researchers'],
                  ['governance', 'Governance & Ethics'],
                  ['charter', 'Founding Charter (Full Text)'],
                  ['contact', 'Contact (info@abiri.africa)'],
                ] as [PageId, string][]
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => onNavigate(id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    textAlign: 'left',
                    color: 'var(--ink-on-dark-muted)',
                    fontSize: '0.9rem',
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div
              className="font-mono"
              style={{
                fontSize: '0.72rem',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: '#C88A2E',
                marginBottom: 14,
              }}
            >
              Institutional Status
            </div>
            <p
              style={{
                fontSize: '0.86rem',
                color: 'var(--ink-on-dark-muted)',
                lineHeight: 1.65,
              }}
            >
              Established {ABIRI_META.established}. Initial Research Period:{' '}
              {ABIRI_META.initialPeriod}.
            </p>
            <p
              style={{
                fontSize: '0.82rem',
                color: '#8D96A5',
                marginTop: 12,
                lineHeight: 1.6,
              }}
            >
              Operating initially as an independent research initiative. Use of the ABIRI
              name does not, by itself, represent incorporation, NGO registration, or
              regulatory accreditation.
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {new Date().getFullYear()} {ABIRI_META.fullName} ({ABIRI_META.acronym})
          </span>
          <span className="font-mono" style={{ fontSize: '0.78rem' }}>
            Founding Charter &amp; Research Mandate &bull; Dec 2026 – Jun 2028
          </span>
        </div>
      </div>
    </footer>
  );
}
