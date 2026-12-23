import { BookOpen, CheckCircle2 } from 'lucide-react';
import {
  RESEARCH_PILLARS,
  RESEARCH_PROJECTS,
} from '../data/charterData';

export function ProjectsPage() {
  return (
    <>
      <section className="hero" style={{ paddingBottom: 42 }}>
        <div className="container">
          <span className="eyebrow">
            <BookOpen size={14} />
            Research Programme
          </span>
          <h1 className="hero-title" style={{ maxWidth: '22ch' }}>
            Ongoing Research
          </h1>
          <p className="hero-description">
            ABIRI&apos;s research programme concentrates on rigorous, reproducible,
            and contextually grounded studies in privacy-preserving biometrics,
            large-scale 1:N identification, algorithmic fairness, and child-centred
            digital identity.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          {RESEARCH_PROJECTS.map((project) => {
            const linkedPillars = RESEARCH_PILLARS.filter((p) =>
              project.pillarIds.includes(p.id)
            );
            return (
              <article key={project.id} className="project-card" style={{ padding: 34 }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 12,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span className="project-code">{project.code}</span>
                    <span
                      className="font-mono"
                      style={{ fontSize: '0.8rem', color: 'var(--ink-tertiary)' }}
                    >
                      {project.number}
                    </span>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {linkedPillars.map((pillar) => (
                      <span
                        key={pillar.id}
                        className={`status-pill badge-${pillar.accent}`}
                      >
                        {pillar.shortTitle}
                      </span>
                    ))}
                  </div>
                </div>

                <h2
                  className="font-serif"
                  style={{ fontSize: '2.1rem', fontWeight: 400, marginTop: 4 }}
                >
                  {project.title}
                </h2>

                <div className="project-proposed">
                  <div
                    className="font-mono"
                    style={{
                      fontSize: '0.7rem',
                      fontStyle: 'normal',
                      textTransform: 'uppercase',
                      color: 'var(--accent-terracotta)',
                      marginBottom: 4,
                    }}
                  >
                    Subtitle / Proposed Title
                  </div>
                  {project.proposedTitle}
                </div>

                <div className="grid-2" style={{ marginTop: 6 }}>
                  <div>
                    <h3
                      className="font-mono"
                      style={{
                        fontSize: '0.76rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                        color: 'var(--ink-tertiary)',
                        marginBottom: 10,
                      }}
                    >
                      Research Focus
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                      {project.focus.map((paragraph) => (
                        <p
                          key={paragraph}
                          style={{ fontSize: '0.95rem', color: 'var(--ink-secondary)' }}
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3
                      className="font-mono"
                      style={{
                        fontSize: '0.76rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                        color: 'var(--ink-tertiary)',
                        marginBottom: 10,
                      }}
                    >
                      Expected Contributions
                    </h3>
                    <ul className="clean-list">
                      {project.expectedContributions.map((item) => (
                        <li key={item}>
                          <CheckCircle2 size={16} color="var(--accent-teal)" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
