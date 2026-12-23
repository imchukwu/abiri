import { Building2, CalendarRange, CheckCircle2, Target } from 'lucide-react';
import {
  INSTITUTIONAL_STRUCTURES,
  PROGRESS_MEASURES,
  ROADMAP_PHASES,
} from '../data/charterData';

export function RoadmapPage() {
  return (
    <>
      <section className="hero" style={{ paddingBottom: 42 }}>
        <div className="container">
          <span className="eyebrow">
            <CalendarRange size={14} />
            Sections 11, 18 &amp; 19
          </span>
          <h1 className="hero-title" style={{ maxWidth: '22ch' }}>
            18-Month Strategic Roadmap &amp; Progress Measures
          </h1>
          <p className="hero-description">
            Covering the initial research period from December 2026 to June 2028 across
            five structured phases, with qualitative and technical benchmarks for
            evaluating progress.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">11 &bull; Five Phases (Dec 2026 – Jun 2028)</span>
            <h2 className="section-heading">Execution Timeline</h2>
          </div>

          <div className="roadmap-list">
            {ROADMAP_PHASES.map((phase) => (
              <article
                key={phase.phase}
                className={`roadmap-item ${phase.status === 'Active' ? 'is-active' : ''}`}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span
                      className="font-mono"
                      style={{
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        color:
                          phase.status === 'Active'
                            ? 'var(--accent-terracotta)'
                            : 'var(--ink-tertiary)',
                      }}
                    >
                      {phase.phase.toUpperCase()}
                    </span>
                    <span
                      className={`status-pill ${
                        phase.status === 'Active' ? 'badge-terracotta' : ''
                      }`}
                      style={
                        phase.status === 'Upcoming'
                          ? { background: 'var(--bg-muted)', color: 'var(--ink-secondary)' }
                          : undefined
                      }
                    >
                      {phase.status}
                    </span>
                  </div>
                  <h3
                    className="font-serif"
                    style={{ fontSize: '1.55rem', fontWeight: 400, marginTop: 8 }}
                  >
                    {phase.title}
                  </h3>
                  <div
                    className="font-mono"
                    style={{
                      fontSize: '0.8rem',
                      color: 'var(--ink-secondary)',
                      marginTop: 8,
                    }}
                  >
                    {phase.timeframe}
                  </div>
                </div>

                <div>
                  <div
                    className="font-mono"
                    style={{
                      fontSize: '0.7rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                      color: 'var(--ink-tertiary)',
                      marginBottom: 10,
                    }}
                  >
                    Key Activities &amp; Milestones
                  </div>
                  <ul className="clean-list">
                    {phase.deliverables.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={16} color="var(--accent-teal)" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">
              <Target size={14} />
              19 &bull; Initial Measures of Progress
            </span>
            <h2 className="section-heading">Evaluating Quality &amp; Usefulness</h2>
            <p className="section-lead">
              During the initial research period from December 2026 to June 2028, ABIRI
              will assess progress using the quality and usefulness of its work rather
              than publication volume alone. Targets may be refined as research
              questions, available data, ethics requirements and resources become clearer.
            </p>
          </div>

          <div className="grid-2">
            {PROGRESS_MEASURES.map((measure, idx) => (
              <div
                key={measure}
                className="card"
                style={{ display: 'flex', gap: 14, alignItems: 'flex-start', padding: 18 }}
              >
                <span
                  className="font-mono"
                  style={{
                    fontSize: '0.76rem',
                    fontWeight: 600,
                    color: 'var(--accent-terracotta)',
                    background: 'var(--accent-terracotta-soft)',
                    padding: '4px 8px',
                    borderRadius: 4,
                    flexShrink: 0,
                  }}
                >
                  M{String(idx + 1).padStart(2, '0')}
                </span>
                <p style={{ fontSize: '0.94rem', color: 'var(--ink-primary)' }}>{measure}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">
              <Building2 size={14} />
              18 &bull; Long-Term Institutional Development
            </span>
            <h2 className="section-heading">Future Institutional Pathways</h2>
            <p className="section-lead">
              ABIRI will begin as an independent research initiative and will review its
              operating structure as its activities grow. Potential future structures
              include:
            </p>
          </div>

          <div className="grid-3">
            {INSTITUTIONAL_STRUCTURES.map((item, idx) => (
              <div key={item} className="card">
                <div
                  className="font-mono"
                  style={{
                    fontSize: '0.75rem',
                    color: 'var(--accent-teal)',
                    marginBottom: 8,
                  }}
                >
                  PATHWAY 0{idx + 1}
                </div>
                <p style={{ fontSize: '0.95rem', color: 'var(--ink-primary)' }}>{item}</p>
              </div>
            ))}
          </div>

          <div
            className="card"
            style={{
              marginTop: 24,
              background: 'var(--bg-muted)',
              fontSize: '0.92rem',
              color: 'var(--ink-secondary)',
            }}
          >
            The choice of structure will be based on ABIRI&apos;s actual activities,
            governance needs, funding model, liability considerations and legal and tax
            advice in the relevant jurisdiction. Any future registration will be
            undertaken only after appropriate name, legal, regulatory and trademark
            checks. The initiative&apos;s initial use of the ABIRI name does not, by
            itself, represent that it is incorporated, registered as an NGO, accredited
            as a research institution or authorised to perform regulated activities.
          </div>
        </div>
      </section>
    </>
  );
}
