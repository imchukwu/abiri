import {
  CheckCircle2,
  Handshake,
  Scale,
  ShieldCheck,
  Users,
  Wallet,
} from 'lucide-react';
import {
  ETHICS_COMMITMENTS,
  FOUNDING_PRINCIPLES,
  FUNDING_SOURCES,
  GOVERNANCE_PROJECT_RECORDS,
  PARTNERSHIP_CATEGORIES,
  TEAM_MEMBERS,
} from '../data/charterData';

export function GovernancePage() {
  return (
    <>
      <section className="hero" style={{ paddingBottom: 42 }}>
        <div className="container">
          <span className="eyebrow">
            <Scale size={14} />
            Governance &amp; Leadership
          </span>
          <h1 className="hero-title" style={{ maxWidth: '22ch' }}>
            Leadership, Ethics, Governance &amp; Independence
          </h1>
          <p className="hero-description">
            ABIRI operates with a proportionate governance structure suited to a small
            founding research team, upholding scientific integrity, strict institutional
            independence, and human-rights-centred safeguards.
          </p>
        </div>
      </section>

      {/* Team */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">
              <Users size={14} />
              Research Leadership and Participation
            </span>
            <h2 className="section-heading">Founding Research Team</h2>
            <p className="section-lead">
              Additional researchers, academic advisers, technical collaborators and
              institutional partners may participate as the initiative develops.
            </p>
          </div>

          <div className="grid-2">
            {TEAM_MEMBERS.map((member) => (
              <article key={member.name} className="card" style={{ padding: 30 }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 8,
                    marginBottom: 12,
                  }}
                >
                  <span className="status-pill badge-terracotta">{member.role}</span>
                  <span className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--ink-tertiary)' }}>
                    {member.badge}
                  </span>
                </div>
                <h3
                  className="font-serif"
                  style={{ fontSize: '1.9rem', fontWeight: 400, marginBottom: 14 }}
                >
                  {member.name}
                </h3>
                <div
                  className="font-mono"
                  style={{
                    fontSize: '0.72rem',
                    textTransform: 'uppercase',
                    color: 'var(--ink-tertiary)',
                    marginBottom: 10,
                  }}
                >
                  Responsibilities
                </div>
                <ul className="clean-list">
                  {member.responsibilities.map((resp) => (
                    <li key={resp}>
                      <CheckCircle2 size={15} color="var(--accent-teal)" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
                {member.note && (
                  <p
                    style={{
                      marginTop: 16,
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
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Ethics & Independence */}
      <section className="section section-muted">
        <div className="container">
          <div className="grid-2">
            <div className="card" style={{ padding: 30 }}>
              <span className="eyebrow">
                <ShieldCheck size={14} />
                Research Ethics &amp; Independence
              </span>
              <h2
                className="font-serif"
                style={{ fontSize: '1.85rem', fontWeight: 400, margin: '10px 0 16px' }}
              >
                Ethical Commitments
              </h2>
              <ul className="clean-list">
                {ETHICS_COMMITMENTS.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={15} color="var(--accent-terracotta)" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p
                style={{
                  marginTop: 18,
                  paddingTop: 14,
                  borderTop: '1px solid var(--border-subtle)',
                  fontWeight: 600,
                  fontSize: '0.92rem',
                  color: 'var(--ink-primary)',
                }}
              >
                ABIRI will not promote the use of biometric identification as an
                automatic basis for denying individuals access to essential services or
                fundamental rights.
              </p>
            </div>

            <div className="card" style={{ padding: 30 }}>
              <span className="eyebrow" style={{ color: 'var(--accent-teal)' }}>
                Institutional Boundaries
              </span>
              <h2
                className="font-serif"
                style={{ fontSize: '1.85rem', fontWeight: 400, margin: '10px 0 16px' }}
              >
                Independence &amp; External Relationships
              </h2>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                  fontSize: '0.93rem',
                  color: 'var(--ink-secondary)',
                }}
              >
                <p>
                  ABIRI is intended to operate as an independent research initiative. Its
                  research priorities, publications, resources and partnerships will be
                  managed separately from the responsibilities of any organisation with
                  which its founder may be professionally affiliated.
                </p>
                <p>
                  Where a research topic overlaps with the work of an employer, partner
                  or other institution, the founder will clarify the scope, ownership,
                  use of resources, access to information, affiliations and publication
                  arrangements before proceeding.
                </p>
                <p>
                  ABIRI will not use another organisation&apos;s confidential information,
                  non-public datasets, equipment, staff time, name or institutional
                  affiliation without appropriate authorisation.
                </p>
                <p>
                  Any institutional affiliation, endorsement or partnership will be stated
                  accurately. ABIRI will not imply that a government agency, employer,
                  university, funder or other organisation endorses its work unless that
                  endorsement has been expressly authorised.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Governance & QA + Partnerships */}
      <section className="section">
        <div className="container">
          <div className="grid-2">
            <div className="card" style={{ padding: 30 }}>
              <span className="eyebrow">Governance &amp; Quality Assurance</span>
              <h2
                className="font-serif"
                style={{ fontSize: '1.85rem', fontWeight: 400, margin: '10px 0 12px' }}
              >
                Project Documentation Standards
              </h2>
              <p style={{ fontSize: '0.93rem', color: 'var(--ink-secondary)', marginBottom: 16 }}>
                For each substantial research project, ABIRI will aim to maintain:
              </p>
              <ul className="clean-list">
                {GOVERNANCE_PROJECT_RECORDS.map((rec) => (
                  <li key={rec}>
                    <CheckCircle2 size={15} color="var(--accent-teal)" />
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
              <p
                style={{
                  marginTop: 16,
                  fontSize: '0.88rem',
                  color: 'var(--ink-secondary)',
                }}
              >
                Authorship will reflect substantive intellectual and research
                contributions, in accordance with the standards of the relevant
                publication or conference. Participation in the initiative alone will not
                automatically confer authorship.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <div className="card" style={{ padding: 30 }}>
                <span className="eyebrow" style={{ color: 'var(--accent-teal)' }}>
                  <Handshake size={14} />
                  Partnerships &amp; Collaboration
                </span>
                <h2
                  className="font-serif"
                  style={{ fontSize: '1.75rem', fontWeight: 400, margin: '10px 0 12px' }}
                >
                  Intended Partner Ecosystem
                </h2>
                <ul className="clean-list">
                  {PARTNERSHIP_CATEGORIES.map((partner) => (
                    <li key={partner}>
                      <CheckCircle2 size={15} color="var(--accent-teal)" />
                      <span>{partner}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card" style={{ padding: 30 }}>
                <span className="eyebrow">
                  <Wallet size={14} />
                  Funding &amp; Resource Strategy
                </span>
                <h2
                  className="font-serif"
                  style={{ fontSize: '1.75rem', fontWeight: 400, margin: '10px 0 12px' }}
                >
                  Lean Model &amp; Safeguards
                </h2>
                <p style={{ fontSize: '0.91rem', color: 'var(--ink-secondary)', marginBottom: 12 }}>
                  ABIRI will initially operate with a lean, low-cost model. As the
                  programme develops, ABIRI may seek:
                </p>
                <ul className="clean-list">
                  {FUNDING_SOURCES.map((src) => (
                    <li key={src}>
                      <CheckCircle2 size={15} color="var(--accent-terracotta)" />
                      <span>{src}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* IP & Founding Principles */}
      <section className="section section-muted">
        <div className="container">
          <div className="card" style={{ padding: 32, marginBottom: 28 }}>
            <span className="eyebrow">Intellectual Property, Data &amp; Publication</span>
            <h2
              className="font-serif"
              style={{ fontSize: '1.85rem', fontWeight: 400, margin: '10px 0 12px' }}
            >
              Openness, Safety &amp; Scientific Integrity
            </h2>
            <p style={{ fontSize: '0.95rem', color: 'var(--ink-secondary)', marginBottom: 10 }}>
              ABIRI may publish research papers, technical reports, datasets, code and
              prototypes openly where this is lawful, safe and consistent with the
              applicable licences and agreements. Open publication will not include
              personal biometric information, identifiable participant data, confidential
              institutional information or materials whose release could create a
              foreseeable security or privacy risk.
            </p>
            <p style={{ fontSize: '0.95rem', color: 'var(--ink-secondary)' }}>
              Research conclusions will be based on evidence and will distinguish measured
              results from assumptions, interpretations and recommendations. Negative or
              inconclusive findings will not be suppressed merely because they do not
              support an expected outcome.
            </p>
          </div>

          <div className="section-header" style={{ marginBottom: 20 }}>
            <span className="eyebrow">Founding Principles</span>
            <h2 className="section-heading">Core Values</h2>
          </div>
          <div className="grid-4">
            {FOUNDING_PRINCIPLES.map((p) => (
              <div key={p.title} className="card">
                <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 6 }}>
                  {p.title}
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
