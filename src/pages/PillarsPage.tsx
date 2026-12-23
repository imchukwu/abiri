import { CheckCircle2, Layers, Microscope, ShieldAlert } from 'lucide-react';
import { METHODOLOGIES, RESEARCH_PILLARS } from '../data/charterData';

export function PillarsPage() {
  return (
    <>
      <section className="hero" style={{ paddingBottom: 42 }}>
        <div className="container">
          <span className="eyebrow">
            <Layers size={14} />
            Research Pillars &amp; Methodology
          </span>
          <h1 className="hero-title" style={{ maxWidth: '22ch' }}>
            Research Pillars &amp; Interdisciplinary Methodology
          </h1>
          <p className="hero-description">
            ABIRI&apos;s research activities are organised around five interconnected
            pillars, combining mathematical, computational, empirical, and policy-oriented
            methodologies.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          {RESEARCH_PILLARS.map((pillar) => (
            <article key={pillar.id} className="pillar-detail">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 12,
                }}
              >
                <span className={`status-pill badge-${pillar.accent}`}>
                  Pillar {pillar.number}
                </span>
                <span
                  className="font-mono"
                  style={{ fontSize: '0.78rem', color: 'var(--ink-tertiary)' }}
                >
                  {pillar.areas.length} Research Areas
                </span>
              </div>
              <h2
                className="font-serif"
                style={{ fontSize: '2.05rem', fontWeight: 400, marginTop: 12 }}
              >
                {pillar.title}
              </h2>
              <p
                style={{
                  color: 'var(--ink-secondary)',
                  marginTop: 8,
                  maxWidth: '72ch',
                  fontSize: '1.02rem',
                }}
              >
                {pillar.summary}
              </p>
              <div className="tag-grid">
                {pillar.areas.map((area) => (
                  <span key={area} className="topic-tag">
                    {area}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">
              <Microscope size={14} />
              Research Methodology
            </span>
            <h2 className="section-heading">Four Methodological Tracks</h2>
            <p className="section-lead">
              Depending on the research question, ABIRI employs mathematical,
              experimental, empirical, and policy-oriented approaches.
            </p>
          </div>

          <div className="grid-2">
            {METHODOLOGIES.map((method) => (
              <div key={method.code} className="card">
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                  <span
                    className="font-mono"
                    style={{
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      padding: '4px 10px',
                      borderRadius: 4,
                      background: 'var(--ink-primary)',
                      color: '#F4F1EA',
                    }}
                  >
                    Track {method.code}
                  </span>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>{method.title}</h3>
                </div>
                <ul className="clean-list">
                  {method.items.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={16} color="var(--accent-teal)" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div
            className="card"
            style={{
              marginTop: 24,
              borderLeft: '4px solid var(--accent-terracotta)',
              display: 'flex',
              gap: 14,
              alignItems: 'flex-start',
            }}
          >
            <ShieldAlert size={22} color="var(--accent-terracotta)" style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <h4 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 4 }}>
                Research Ethics &amp; Data Protection Safeguard
              </h4>
              <p style={{ fontSize: '0.94rem', color: 'var(--ink-secondary)' }}>
                All research involving human participants or sensitive biometric
                information will follow applicable research ethics, data protection and
                consent requirements.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
