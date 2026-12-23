import { FileText, Printer } from 'lucide-react';
import {
  ABIRI_META,
  CORE_OBJECTIVES,
  ETHICS_COMMITMENTS,
  EXPECTED_OUTPUTS,
  FOUNDING_PRINCIPLES,
  FUNDING_SOURCES,
  GEOGRAPHIC_PRIORITIES,
  GOVERNANCE_PROJECT_RECORDS,
  INSTITUTIONAL_STRUCTURES,
  INTRODUCTION_PARAGRAPHS,
  METHODOLOGIES,
  MISSION_TEXT,
  PARTNERSHIP_CATEGORIES,
  PROGRESS_MEASURES,
  RESEARCH_PILLARS,
  RESEARCH_PROJECTS,
  ROADMAP_PHASES,
  TEAM_MEMBERS,
  VISION_TEXT,
} from '../data/charterData';

const TOC_SECTIONS = [
  { id: 'sec-1', label: '1. Introduction' },
  { id: 'sec-2', label: '2. Vision' },
  { id: 'sec-3', label: '3. Mission' },
  { id: 'sec-4', label: '4. Core Objectives' },
  { id: 'sec-5', label: '5. Research Pillars' },
  { id: 'sec-6', label: '6. Initial Research Agenda' },
  { id: 'sec-7', label: '7. Research Methodology' },
  { id: 'sec-8', label: '8. Geographic Focus' },
  { id: 'sec-9', label: '9. Research Leadership' },
  { id: 'sec-10', label: '10. Expected Outputs' },
  { id: 'sec-11', label: '11. 18-Month Roadmap' },
  { id: 'sec-12', label: '12. Ethics & Independence' },
  { id: 'sec-13', label: '13. Partnerships' },
  { id: 'sec-14', label: '14. External Relationships' },
  { id: 'sec-15', label: '15. Governance & QA' },
  { id: 'sec-16', label: '16. Funding Strategy' },
  { id: 'sec-17', label: '17. IP, Data & Publication' },
  { id: 'sec-18', label: '18. Institutional Development' },
  { id: 'sec-19', label: '19. Measures of Progress' },
  { id: 'sec-20', label: '20. Founding Principles' },
  { id: 'sec-21', label: '21. Conclusion' },
];

export function CharterPage() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <section className="hero no-print" style={{ paddingBottom: 36 }}>
        <div className="container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: 20,
            }}
          >
            <div>
              <span className="eyebrow">
                <FileText size={14} />
                Official Document
              </span>
              <h1 className="hero-title" style={{ maxWidth: '24ch' }}>
                Founding Charter, Research Mandate &amp; Strategic Direction
              </h1>
            </div>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => window.print()}
            >
              <Printer size={16} />
              Print / Save PDF
            </button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container charter-layout">
          <aside className="charter-toc no-print" aria-label="Charter Table of Contents">
            <div
              className="font-mono"
              style={{
                fontSize: '0.72rem',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                color: 'var(--ink-tertiary)',
                marginBottom: 10,
                paddingLeft: 10,
              }}
            >
              Contents (21 Sections)
            </div>
            {TOC_SECTIONS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="charter-toc-link"
                onClick={() => scrollTo(item.id)}
              >
                {item.label}
              </button>
            ))}
          </aside>

          <article className="charter-doc">
            <header
              style={{
                paddingBottom: 24,
                marginBottom: 28,
                borderBottom: '2px solid var(--ink-primary)',
              }}
            >
              <div
                className="font-mono"
                style={{ fontSize: '0.78rem', color: 'var(--accent-terracotta)' }}
              >
                {ABIRI_META.acronym} &bull; FOUNDING DOCUMENT
              </div>
              <h2
                className="font-serif"
                style={{ fontSize: '2.35rem', fontWeight: 400, marginTop: 6 }}
              >
                {ABIRI_META.fullName}
              </h2>
              <p style={{ color: 'var(--ink-secondary)', marginTop: 6 }}>
                {ABIRI_META.subtitle}
              </p>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 20,
                  marginTop: 16,
                  fontSize: '0.86rem',
                  color: 'var(--ink-secondary)',
                }}
              >
                <span>
                  <strong>Established:</strong> {ABIRI_META.established}
                </span>
                <span>
                  <strong>Initial Research Period:</strong> {ABIRI_META.initialPeriod}
                </span>
                <span>
                  <strong>Founder &amp; Research Lead:</strong> {ABIRI_META.founderRole}
                </span>
                <span>
                  <strong>Research Team:</strong> {ABIRI_META.teamSummary}
                </span>
              </div>
            </header>

            <section id="sec-1" className="charter-section">
              <h3>1. Introduction</h3>
              {INTRODUCTION_PARAGRAPHS.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </section>

            <section id="sec-2" className="charter-section">
              <h3>2. Vision</h3>
              <p>{VISION_TEXT}</p>
            </section>

            <section id="sec-3" className="charter-section">
              <h3>3. Mission</h3>
              <p>{MISSION_TEXT}</p>
            </section>

            <section id="sec-4" className="charter-section">
              <h3>4. Core Objectives</h3>
              <p>ABIRI will pursue the following objectives:</p>
              <ul style={{ paddingLeft: 20, color: 'var(--ink-secondary)' }}>
                {CORE_OBJECTIVES.map((obj) => (
                  <li key={obj} style={{ marginBottom: 6 }}>
                    {obj}
                  </li>
                ))}
              </ul>
            </section>

            <section id="sec-5" className="charter-section">
              <h3>5. Research Pillars</h3>
              <p>
                ABIRI&apos;s research activities will be organised around five
                interconnected pillars.
              </p>
              {RESEARCH_PILLARS.map((pillar) => (
                <div key={pillar.id} style={{ marginTop: 18 }}>
                  <h4 style={{ fontSize: '1.08rem', marginBottom: 4 }}>
                    {pillar.number} {pillar.title}
                  </h4>
                  <p>{pillar.summary}</p>
                  <ul style={{ paddingLeft: 20, color: 'var(--ink-secondary)' }}>
                    {pillar.areas.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>

            <section id="sec-6" className="charter-section">
              <h3>6. Initial Research Agenda: 2026–2028</h3>
              <p>
                The initial research programme will concentrate on three principal
                research projects.
              </p>
              {RESEARCH_PROJECTS.map((proj) => (
                <div key={proj.id} style={{ marginTop: 18 }}>
                  <h4 style={{ fontSize: '1.08rem', marginBottom: 4 }}>
                    {proj.number}: {proj.title}
                  </h4>
                  <p>
                    <strong>Proposed title:</strong> {proj.proposedTitle}
                  </p>
                  <p>
                    <strong>Research focus:</strong> {proj.focus.join(' ')}
                  </p>
                  <p>
                    <strong>Expected contributions:</strong>
                  </p>
                  <ul style={{ paddingLeft: 20, color: 'var(--ink-secondary)' }}>
                    {proj.expectedContributions.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>

            <section id="sec-7" className="charter-section">
              <h3>7. Research Methodology</h3>
              <p>
                ABIRI will employ interdisciplinary research methodologies, combining
                mathematical, computational, empirical and policy-oriented approaches.
              </p>
              {METHODOLOGIES.map((m) => (
                <div key={m.code} style={{ marginTop: 14 }}>
                  <h4 style={{ fontSize: '1rem', marginBottom: 4 }}>
                    {m.code}. {m.title}
                  </h4>
                  <ul style={{ paddingLeft: 20, color: 'var(--ink-secondary)' }}>
                    {m.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
              <p style={{ marginTop: 12 }}>
                All research involving human participants or sensitive biometric
                information will follow applicable research ethics, data protection and
                consent requirements.
              </p>
            </section>

            <section id="sec-8" className="charter-section">
              <h3>8. Geographic Focus</h3>
              <p>
                ABIRI will have an African research orientation and an international
                research outlook. Initial geographical priorities include:
              </p>
              <ul style={{ paddingLeft: 20, color: 'var(--ink-secondary)' }}>
                {GEOGRAPHIC_PRIORITIES.map((g) => (
                  <li key={g.country}>{g.country}</li>
                ))}
                <li>Other African countries as relevant to individual research questions</li>
              </ul>
            </section>

            <section id="sec-9" className="charter-section">
              <h3>9. Research Leadership and Participation</h3>
              <p>ABIRI will initially operate through a small founding research team.</p>
              {TEAM_MEMBERS.map((m) => (
                <div key={m.name} style={{ marginTop: 14 }}>
                  <h4 style={{ fontSize: '1.05rem', marginBottom: 4 }}>
                    {m.role} &ndash; {m.name}
                  </h4>
                  <ul style={{ paddingLeft: 20, color: 'var(--ink-secondary)' }}>
                    {m.responsibilities.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                  {m.note && <p style={{ marginTop: 6 }}>{m.note}</p>}
                </div>
              ))}
            </section>

            <section id="sec-10" className="charter-section">
              <h3>10. Expected Research Outputs</h3>
              <ul style={{ paddingLeft: 20, color: 'var(--ink-secondary)' }}>
                {EXPECTED_OUTPUTS.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
              <p style={{ marginTop: 10 }}>
                ABIRI will prioritise research quality, reproducibility, scientific
                integrity and practical relevance over publication volume.
              </p>
            </section>

            <section id="sec-11" className="charter-section">
              <h3>11. Initial 18-Month Strategic Roadmap</h3>
              {ROADMAP_PHASES.map((phase) => (
                <div key={phase.phase} style={{ marginTop: 14 }}>
                  <h4 style={{ fontSize: '1.02rem', marginBottom: 4 }}>
                    {phase.phase}: {phase.title} ({phase.timeframe})
                  </h4>
                  <ul style={{ paddingLeft: 20, color: 'var(--ink-secondary)' }}>
                    {phase.deliverables.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>

            <section id="sec-12" className="charter-section">
              <h3>12. Research Ethics and Independence</h3>
              <p>
                ABIRI will maintain independence, scientific integrity and responsible
                research practices. The initiative will:
              </p>
              <ul style={{ paddingLeft: 20, color: 'var(--ink-secondary)' }}>
                {ETHICS_COMMITMENTS.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
              <p style={{ marginTop: 10 }}>
                ABIRI will not promote the use of biometric identification as an automatic
                basis for denying individuals access to essential services or fundamental
                rights.
              </p>
            </section>

            <section id="sec-13" className="charter-section">
              <h3>13. Partnerships and Collaboration</h3>
              <p>ABIRI intends to develop relationships with:</p>
              <ul style={{ paddingLeft: 20, color: 'var(--ink-secondary)' }}>
                {PARTNERSHIP_CATEGORIES.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <p style={{ marginTop: 10 }}>
                Partnerships will be based on shared research objectives, clear
                responsibilities, respect for research independence and appropriate
                agreements on data, confidentiality, intellectual property and
                publication.
              </p>
            </section>

            <section id="sec-14" className="charter-section">
              <h3>14. Independence and Relationship with Other Organisations</h3>
              <p>
                ABIRI is intended to operate as an independent research initiative. Its
                research priorities, publications, resources and partnerships will be
                managed separately from the responsibilities of any organisation with
                which its founder may be professionally affiliated.
              </p>
              <p>
                Where a research topic overlaps with the work of an employer, partner or
                other institution, the founder will clarify the scope, ownership, use of
                resources, access to information, affiliations and publication arrangements
                before proceeding.
              </p>
              <p>
                ABIRI will not use another organisation&apos;s confidential information,
                non-public datasets, equipment, staff time, name or institutional
                affiliation without appropriate authorisation. Research conducted for or
                on behalf of another institution will be governed by the relevant
                agreement with that institution.
              </p>
              <p>
                Any institutional affiliation, endorsement or partnership will be stated
                accurately. ABIRI will not imply that a government agency, employer,
                university, funder or other organisation endorses its work unless that
                endorsement has been expressly authorised.
              </p>
            </section>

            <section id="sec-15" className="charter-section">
              <h3>15. Research Governance and Quality Assurance</h3>
              <p>
                During its initial stage, ABIRI will operate with a proportionate
                governance structure suited to a small founding research team. For each
                substantial research project, ABIRI will aim to maintain:
              </p>
              <ul style={{ paddingLeft: 20, color: 'var(--ink-secondary)' }}>
                {GOVERNANCE_PROJECT_RECORDS.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </section>

            <section id="sec-16" className="charter-section">
              <h3>16. Funding and Resource Strategy</h3>
              <p>
                ABIRI will initially operate with a lean, low-cost model. As the research
                programme develops, ABIRI may seek:
              </p>
              <ul style={{ paddingLeft: 20, color: 'var(--ink-secondary)' }}>
                {FUNDING_SOURCES.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <p style={{ marginTop: 10 }}>
                All funding and material support will be disclosed where relevant. Funding
                arrangements must not compromise the integrity of research findings, the
                independence of publication or the rights and privacy of research
                participants.
              </p>
            </section>

            <section id="sec-17" className="charter-section">
              <h3>17. Intellectual Property, Data and Publication Principles</h3>
              <p>
                ABIRI will seek to make research outputs useful and accessible while
                respecting intellectual property rights, privacy, licensing obligations
                and legitimate confidentiality requirements.
              </p>
              <p>
                ABIRI may publish research papers, technical reports, datasets, code and
                prototypes openly where this is lawful, safe and consistent with the
                applicable licences and agreements. Open publication will not include
                personal biometric information, identifiable participant data,
                confidential institutional information or materials whose release could
                create a foreseeable security or privacy risk.
              </p>
              <p>
                Research conclusions will be based on evidence and will distinguish
                measured results from assumptions, interpretations and recommendations.
                Negative or inconclusive findings will not be suppressed merely because
                they do not support an expected outcome.
              </p>
            </section>

            <section id="sec-18" className="charter-section">
              <h3>18. Long-Term Institutional Development</h3>
              <p>
                ABIRI will begin as an independent research initiative and will review its
                operating structure as its activities grow. Potential future structures
                include:
              </p>
              <ul style={{ paddingLeft: 20, color: 'var(--ink-secondary)' }}>
                {INSTITUTIONAL_STRUCTURES.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </section>

            <section id="sec-19" className="charter-section">
              <h3>19. Initial Measures of Progress</h3>
              <p>
                During the initial research period from December 2026 to June 2028, ABIRI
                will assess progress using the quality and usefulness of its work rather
                than publication volume alone:
              </p>
              <ul style={{ paddingLeft: 20, color: 'var(--ink-secondary)' }}>
                {PROGRESS_MEASURES.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </section>

            <section id="sec-20" className="charter-section">
              <h3>20. Founding Principles</h3>
              <ul style={{ paddingLeft: 20, color: 'var(--ink-secondary)' }}>
                {FOUNDING_PRINCIPLES.map((p) => (
                  <li key={p.title} style={{ marginBottom: 6 }}>
                    <strong>{p.title}:</strong> {p.description}
                  </li>
                ))}
              </ul>
            </section>

            <section id="sec-21" className="charter-section">
              <h3>21. Conclusion</h3>
              <p>
                The African Biometrics &amp; Identity Research Initiative is being
                established to contribute to the scientific understanding and responsible
                development of biometric identification, digital identity and artificial
                intelligence.
              </p>
              <p>
                Its starting point is a focused research programme led by a small founding
                team. Its longer-term ambition is to help strengthen African research
                capacity, generate useful scientific knowledge, develop practical
                technologies and contribute to global discussions on trustworthy identity
                systems.
              </p>
              <p>
                ABIRI recognises that the future of digital identity will not be
                determined by recognition accuracy or technological scale alone. It will
                also depend on whether identity systems protect privacy, treat people
                fairly, include those who might otherwise be excluded and remain
                accountable to the individuals and societies they serve.
              </p>
              <p>
                Through independent research, collaboration and responsible innovation,
                ABIRI aims to contribute to that future.
              </p>
            </section>
          </article>
        </div>
      </section>
    </>
  );
}
