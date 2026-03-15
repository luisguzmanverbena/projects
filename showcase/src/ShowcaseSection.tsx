import { useState, type CSSProperties } from 'react';
import type { ShowcaseSection as SectionType } from './types';
import { StateToggle } from './StateToggle';

/* ── Design tokens ──────────────────────────────────────────── */

const T = {
  serif: "'Instrument Serif', Georgia, serif",
  mono: "'DM Mono', 'SF Mono', monospace",
  sans: "'DM Sans', -apple-system, sans-serif",
  textPrimary: '#1A1A2E',
  textSecondary: '#4A5568',
  textMuted: '#7A8599',
  borderSubtle: '#E2E6EB',
} as const;

/* ── Chrome palette (matches WireframeChrome) ───────────────── */

const C = {
  barBg: '#f0f0f0',
  dot: '#c6c6c6',
  urlBar: '#e0e0e0',
  tabActive: '#e8e8e8',
  tabText: '#525252',
  tabTextMuted: '#8d8d8d',
  border: '#c6c6c6',
} as const;

/* ── Styles ─────────────────────────────────────────────────── */

const sectionContainer: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 0,
};

const headerArea: CSSProperties = {
  marginBottom: 20,
};

const stageNumberStyle: CSSProperties = {
  fontFamily: T.mono,
  fontSize: '0.75rem',
  color: T.textMuted,
  textTransform: 'uppercase',
  letterSpacing: '0.1em',
  marginBottom: 4,
};

const titleStyle: CSSProperties = {
  fontFamily: T.serif,
  fontSize: '1.5rem',
  color: T.textPrimary,
  margin: 0,
  lineHeight: 1.3,
  fontWeight: 400,
};

const subtitleStyle: CSSProperties = {
  fontFamily: T.sans,
  fontSize: '0.95rem',
  color: T.textSecondary,
  margin: '4px 0 0',
  fontWeight: 400,
  lineHeight: 1.5,
};

const wireframeContainer: CSSProperties = {
  position: 'relative',
  height: 700,
  overflow: 'hidden',
  background: '#f8f8f8',
  borderRadius: 12,
  boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 8px 32px rgba(0,0,0,0.12)',
  border: '1px solid #e0e0e0',
};

const chromeBar: CSSProperties = {
  height: 36,
  background: C.barBg,
  borderBottom: `1px solid ${C.border}`,
  display: 'flex',
  alignItems: 'center',
  padding: '0 12px',
  gap: 8,
  userSelect: 'none',
  flexShrink: 0,
};

function dotStyle(i: number): CSSProperties {
  return {
    width: 10,
    height: 10,
    borderRadius: '50%',
    background: C.dot,
    marginLeft: i === 0 ? 0 : 4,
  };
}

const tabStyle: CSSProperties = {
  padding: '4px 12px',
  borderRadius: '6px 6px 0 0',
  fontSize: 11,
  fontFamily: "'DM Sans', system-ui, sans-serif",
  background: C.tabActive,
  color: C.tabText,
};

const tabPlusStyle: CSSProperties = {
  padding: '4px 8px',
  fontSize: 11,
  fontFamily: "'DM Sans', system-ui, sans-serif",
  color: C.tabTextMuted,
};

const urlBarStyle: CSSProperties = {
  flex: 1,
  maxWidth: 480,
  height: 20,
  borderRadius: 10,
  background: C.urlBar,
  margin: '0 auto',
};

const contentArea: CSSProperties = {
  position: 'relative',
  height: 'calc(100% - 37px)',
  overflow: 'hidden',
  background: '#ffffff',
};

const toggleArea: CSSProperties = {
  marginTop: 16,
};

const annotationArea: CSSProperties = {
  borderTop: `1px solid ${T.borderSubtle}`,
  paddingTop: 24,
  marginTop: 24,
  fontFamily: T.sans,
  fontSize: '0.9rem',
  lineHeight: 1.7,
  color: T.textSecondary,
};

/* ── Component ──────────────────────────────────────────────── */

export interface ShowcaseSectionProps {
  section: SectionType;
}

export function ShowcaseSection({ section }: ShowcaseSectionProps) {
  const stateNames = Object.keys(section.states);
  const [active, setActive] = useState(stateNames[0] ?? '');

  const ActiveComponent = section.states[active];

  return (
    <div style={sectionContainer}>
      {/* Section header */}
      <div style={headerArea}>
        {section.stageNumber && (
          <div style={stageNumberStyle}>{section.stageNumber}</div>
        )}
        <h2 style={titleStyle}>{section.title}</h2>
        {section.subtitle && <p style={subtitleStyle}>{section.subtitle}</p>}
      </div>

      {/* Wireframe area */}
      <div style={wireframeContainer}>
        {/* Browser chrome bar */}
        <div style={chromeBar}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={dotStyle(i)} />
          ))}
          <div style={{ width: 12 }} />
          <div style={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            <span style={tabStyle}>Platform</span>
            <span style={tabPlusStyle}>+</span>
          </div>
          <div style={urlBarStyle} />
          <div style={{ width: 48 }} />
        </div>

        {/* Rendered wireframe state */}
        <div style={contentArea}>
          {ActiveComponent && <ActiveComponent />}
        </div>
      </div>

      {/* State toggle pills */}
      {stateNames.length > 1 && (
        <div style={toggleArea}>
          <StateToggle
            states={stateNames}
            active={active}
            onSelect={setActive}
          />
        </div>
      )}

      {/* Annotation */}
      {section.annotation && (
        <div style={annotationArea}>
          <style dangerouslySetInnerHTML={{ __html: `
            .ann-grid {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 24px 32px;
            }
            .ann-block h3 {
              font-family: 'DM Mono', 'SF Mono', monospace;
              font-size: 0.72rem;
              text-transform: uppercase;
              letter-spacing: 0.12em;
              color: #7A8599;
              margin: 0 0 8px;
            }
            .ann-block p {
              margin: 0 0 8px;
              font-size: 0.88rem;
              line-height: 1.65;
              color: #4A5568;
              font-weight: 300;
            }
            .ann-block ul {
              margin: 0; padding: 0; list-style: none;
            }
            .ann-block ul li {
              padding-left: 12px;
              position: relative;
              margin-bottom: 4px;
              font-size: 0.85rem;
              line-height: 1.55;
              color: #4A5568;
              font-weight: 300;
            }
            .ann-block ul li::before {
              content: '';
              position: absolute;
              left: 0;
              top: 0.55em;
              width: 4px;
              height: 4px;
              border-radius: 50%;
              background: #7A8599;
            }
            .ann-block ul li strong {
              font-weight: 500;
              color: #1A1A2E;
            }
          `}} />
          <div className="ann-grid" dangerouslySetInnerHTML={{ __html: section.annotation }} />
        </div>
      )}
    </div>
  );
}
