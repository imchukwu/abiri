import { ArrowRight, CheckCircle2, Mail, Users } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/charterData';
import type { PageId } from '../components/Navbar';

interface ResearchersPageProps {
  onNavigate: (page: PageId) => void;
}

export function ResearchersPage({ onNavigate }: ResearchersPageProps) {
  return (
    <>
      <section className="hero" style={{ paddingBottom: 42 }}>
        <div className="container">
          <span className="eyebrow">
            <Users size={14} />
            Founding Research Team
          </span>
          <h1 className="hero-title" style={{ maxWidth: '22ch' }}>
            Researchers
          </h1>
          <p className="hero-description">
            ABIRI operates initially through a focused founding research team, combining
            senior research leadership with structured early-career research mentorship.
            Additional researchers, academic advisers, technical collaborators, and
            institutional partners may participate as the initiative develops.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          {TEAM_MEMBERS.map((member) => (
            <article key={member.name} className="researcher-card">
              <div className="researcher-photo-wrap">
                <img
                  src={member.image}
                  alt={`${member.name} — ${member.role}`}
                  className="researcher-photo"
                />
              </div>

              <div className="researcher-body">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 10,
                  }}
                >
                  <span className="status-pill badge-terracotta">{member.role}</span>
                  <span
                    className="font-mono"
                    style={{ fontSize: '0.76rem', color: 'var(--ink-tertiary)' }}
                  >
                    {member.badge}
                  </span>
                </div>

                <h2
                  className="font-serif"
                  style={{ fontSize: '2.2rem', fontWeight: 400, lineHeight: 1.15 }}
                >
                  {member.name}
                </h2>

                <p style={{ fontSize: '0.98rem', color: 'var(--ink-secondary)' }}>
                  {member.bio}
                </p>

                <div>
                  <div
                    className="font-mono"
                    style={{
                      fontSize: '0.72rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                      color: 'var(--ink-tertiary)',
                      marginBottom: 8,
                    }}
                  >
                    Research Focus
                  </div>
                  <div className="tag-grid" style={{ marginTop: 0 }}>
                    {member.researchFocus.map((topic) => (
                      <span key={topic} className="topic-tag">
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <div
                    className="font-mono"
                    style={{
                      fontSize: '0.72rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                      color: 'var(--ink-tertiary)',
                      marginBottom: 8,
                    }}
                  >
                    Key Responsibilities
                  </div>
                  <ul className="clean-list">
                    {member.responsibilities.map((resp) => (
                      <li key={resp}>
                        <CheckCircle2 size={15} color="var(--accent-teal)" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {member.note && (
                  <p
                    style={{
                      padding: 12,
                      background: 'var(--bg-muted)',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: '0.88rem',
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    {member.note}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <div
            className="card"
            style={{
              padding: 32,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 24,
            }}
          >
            <div style={{ maxWidth: '60ch' }}>
              <span className="eyebrow">Collaboration &amp; Advisory</span>
              <h2
                className="font-serif"
                style={{ fontSize: '1.9rem', fontWeight: 400, marginTop: 8 }}
              >
                Interested in collaborating with ABIRI?
              </h2>
              <p style={{ color: 'var(--ink-secondary)', marginTop: 8 }}>
                We welcome inquiries from university researchers, academic advisers,
                civil society organisations, and technical collaborators working on
                trustworthy biometrics and digital identity in Africa.
              </p>
            </div>
            <button
              type="button"
              className="btn-primary"
              onClick={() => onNavigate('contact')}
            >
              <Mail size={16} />
              Contact Us
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
