import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  FileText,
  Globe2,
  ShieldCheck,
} from 'lucide-react';
import {
  ABIRI_META,
  CORE_OBJECTIVES,
  FOUNDING_PRINCIPLES,
  GEOGRAPHIC_PRIORITIES,
  INTRODUCTION_PARAGRAPHS,
  MISSION_TEXT,
  RESEARCH_PILLARS,
  RESEARCH_PROJECTS,
  VISION_TEXT,
} from '../data/charterData';
import type { PageId } from '../components/Navbar';

interface OverviewPageProps {
  onNavigate: (page: PageId) => void;
}

export function OverviewPage({ onNavigate }: OverviewPageProps) {
  const [selectedPillarId, setSelectedPillarId] = useState(RESEARCH_PILLARS[0].id);
  const activePillar =
    RESEARCH_PILLARS.find((p) => p.id === selectedPillarId) ?? RESEARCH_PILLARS[0];

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">
              <Compass size={14} />
              Founding Charter &amp; Research Mandate
            </span>
            <h1 className="hero-title">
              Advancing <em>trustworthy</em> biometrics, secure digital identity &amp;
              responsible AI in Africa.
            </h1>
            <p className="hero-description">
              {INTRODUCTION_PARAGRAPHS[0]}
            </p>
            <div className="hero-actions">
              <button
                type="button"
                className="btn-primary"
                onClick={() => onNavigate('projects')}
              >
                Explore Ongoing Research
                <ArrowRight size={16} />
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => onNavigate('charter')}
              >
                <FileText size={16} />
                Read Founding Charter
              </button>
            </div>
          </div>

          <aside className="hero-meta-card" aria-label="Initiative summary">
            <div className="meta-card-header">
              <span
                className="font-mono"
                style={{ fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.06em' }}
              >
                CHARTER PROFILE
              </span>
              <span className="status-pill">
                <span className="status-dot" />
                Phase 1 Active
              </span>
            </div>
            <div className="meta-list">
              <div className="meta-row">
                <span className="meta-label">Initiative</span>
                <span className="meta-value">{ABIRI_META.fullName}</span>
              </div>
              <div className="meta-row">
                <span className="meta-label">Established</span>
                <span className="meta-value">{ABIRI_META.established}</span>
              </div>
              <div className="meta-row">
                <span className="meta-label">Initial Research Period</span>
                <span className="meta-value">{ABIRI_META.initialPeriod}</span>
              </div>
              <div className="meta-row">
                <span className="meta-label">Founder &amp; Research Lead</span>
                <span className="meta-value">
                  Ikechukwu Chukwu ({ABIRI_META.founderRole})
                </span>
              </div>
              <div className="meta-row">
                <span className="meta-label">Founding Research Team</span>
                <span className="meta-value">{ABIRI_META.teamSummary}</span>
              </div>
              <div className="meta-row">
                <span className="meta-label">Priority Geographies</span>
                <span className="meta-value">
                  Nigeria, Kenya, Ghana, South Africa &amp; broader Africa
                </span>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section">
        <div className="container">
          <div className="grid-2">
            <div className="vm-card vision">
              <span className="eyebrow">Vision</span>
              <p className="vm-quote">&ldquo;{VISION_TEXT}&rdquo;</p>
            </div>
            <div className="vm-card mission">
              <span className="eyebrow" style={{ color: 'var(--accent-teal)' }}>
                Mission
              </span>
              <p className="vm-quote">&ldquo;{MISSION_TEXT}&rdquo;</p>
            </div>
          </div>

          <div
            className="card"
            style={{
              marginTop: 24,
              background: 'var(--bg-muted)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 24,
            }}
          >
            <div>
              <div className="eyebrow" style={{ marginBottom: 8 }}>
                Context &amp; Rationale
              </div>
              <p style={{ fontSize: '0.94rem', color: 'var(--ink-secondary)' }}>
                {INTRODUCTION_PARAGRAPHS[1]}
              </p>
            </div>
            <div>
              <div className="eyebrow" style={{ marginBottom: 8 }}>
                Theoretical &amp; Applied Rigour
              </div>
              <p style={{ fontSize: '0.94rem', color: 'var(--ink-secondary)' }}>
                {INTRODUCTION_PARAGRAPHS[3]} {INTRODUCTION_PARAGRAPHS[4]}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Research Pillars */}
      <section className="section section-muted">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="eyebrow">Five Interconnected Pillars</span>
              <h2 className="section-heading" style={{ marginTop: 8 }}>
                Research Architecture
              </h2>
            </div>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => onNavigate('pillars')}
            >
              View Pillars &amp; Methodologies
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="pillar-tabs" role="tablist" aria-label="Research Pillars">
            {RESEARCH_PILLARS.map((pillar) => (
              <button
                key={pillar.id}
                type="button"
                role="tab"
                aria-selected={activePillar.id === pillar.id}
                className={`pillar-tab ${activePillar.id === pillar.id ? 'active' : ''}`}
                onClick={() => setSelectedPillarId(pillar.id)}
              >
                <span className="pillar-tab-num">Pillar {pillar.number}</span>
                <span className="pillar-tab-title">{pillar.shortTitle}</span>
              </button>
            ))}
          </div>

          <div className="pillar-detail" role="tabpanel">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                flexWrap: 'wrap',
                gap: 12,
              }}
            >
              <span className={`status-pill badge-${activePillar.accent}`}>
                Section {activePillar.number}
              </span>
              <span className="font-mono" style={{ fontSize: '0.78rem', color: 'var(--ink-tertiary)' }}>
                {activePillar.areas.length} Focus Areas
              </span>
            </div>
            <h3
              className="font-serif"
              style={{ fontSize: '2rem', fontWeight: 400, marginTop: 12 }}
            >
              {activePillar.title}
            </h3>
            <p
              style={{
                color: 'var(--ink-secondary)',
                marginTop: 8,
                maxWidth: '68ch',
                fontSize: '1rem',
              }}
            >
              {activePillar.summary}
            </p>
            <div className="tag-grid">
              {activePillar.areas.map((area) => (
                <span key={area} className="topic-tag">
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Principal Research Projects */}
      <section className="section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="eyebrow">Ongoing Research</span>
              <h2 className="section-heading" style={{ marginTop: 8 }}>
                Principal Research Studies
              </h2>
            </div>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => onNavigate('projects')}
            >
              View Ongoing Research
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="grid-2">
            {RESEARCH_PROJECTS.map((project) => (
              <article key={project.id} className="project-card">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <span className="project-code">{project.code}</span>
                  <span
                    className="font-mono"
                    style={{ fontSize: '0.75rem', color: 'var(--ink-tertiary)' }}
                  >
                    {project.number}
                  </span>
                </div>
                <h3
                  className="font-serif"
                  style={{ fontSize: '1.55rem', fontWeight: 400, lineHeight: 1.25 }}
                >
                  {project.title}
                </h3>
                <p style={{ fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>
                  {project.focus[0]}
                </p>
                <div style={{ marginTop: 'auto', paddingTop: 12, borderTop: '1px solid var(--border-subtle)' }}>
                  <div
                    className="font-mono"
                    style={{
                      fontSize: '0.7rem',
                      textTransform: 'uppercase',
                      color: 'var(--ink-tertiary)',
                      marginBottom: 8,
                    }}
                  >
                    Expected Contributions
                  </div>
                  <ul className="clean-list">
                    {project.expectedContributions.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={15} color="var(--accent-teal)" />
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

      {/* Core Objectives */}
      <section className="section section-muted">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Mandate</span>
            <h2 className="section-heading">Core Objectives</h2>
            <p className="section-lead">
              Ten foundational objectives guiding ABIRI&apos;s scientific, technical,
              ethical, and capacity-building work.
            </p>
          </div>
          <div className="grid-2">
            {CORE_OBJECTIVES.map((obj, idx) => (
              <div
                key={obj}
                className="card"
                style={{ display: 'flex', gap: 16, alignItems: 'flex-start', padding: 20 }}
              >
                <span
                  className="font-mono"
                  style={{
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    color: 'var(--accent-terracotta)',
                    background: 'var(--accent-terracotta-soft)',
                    padding: '4px 9px',
                    borderRadius: 4,
                    flexShrink: 0,
                  }}
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <p style={{ fontSize: '0.95rem', color: 'var(--ink-primary)' }}>{obj}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Geographic Focus */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">
              <Globe2 size={14} />
              Geographic Focus
            </span>
            <h2 className="section-heading">
              African Research Orientation, International Outlook
            </h2>
            <p className="section-lead">
              Research considers the diversity of African identity systems, legal
              frameworks, infrastructure, population characteristics, and institutional
              environments, while encouraging international collaboration that builds
              African scientific capacity.
            </p>
          </div>

          <div className="grid-4">
            {GEOGRAPHIC_PRIORITIES.map((geo) => (
              <div key={geo.country} className="card">
                <div
                  className="font-mono"
                  style={{
                    fontSize: '0.72rem',
                    textTransform: 'uppercase',
                    color: 'var(--accent-teal)',
                    marginBottom: 6,
                  }}
                >
                  {geo.region}
                </div>
                <h3
                  className="font-serif"
                  style={{ fontSize: '1.6rem', fontWeight: 400, marginBottom: 8 }}
                >
                  {geo.country}
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                  {geo.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founding Principles */}
      <section className="section section-dark">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="eyebrow" style={{ color: '#C88A2E' }}>
                <ShieldCheck size={14} />
                Founding Principles
              </span>
              <h2 className="section-heading" style={{ marginTop: 8 }}>
                Eight Principles Guiding Every Inquiry
              </h2>
            </div>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => onNavigate('governance')}
            >
              Governance &amp; Ethics
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="grid-4">
            {FOUNDING_PRINCIPLES.map((principle) => (
              <div
                key={principle.title}
                style={{
                  background: 'var(--bg-ink-soft)',
                  border: '1px solid #2A313D',
                  borderRadius: 'var(--radius-md)',
                  padding: 22,
                }}
              >
                <h3
                  style={{
                    fontSize: '1.02rem',
                    fontWeight: 600,
                    color: '#F4F1EA',
                    marginBottom: 8,
                  }}
                >
                  {principle.title}
                </h3>
                <p
                  style={{
                    fontSize: '0.88rem',
                    color: 'var(--ink-on-dark-muted)',
                    lineHeight: 1.6,
                  }}
                >
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
