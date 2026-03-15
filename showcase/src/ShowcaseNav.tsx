import type { CSSProperties } from 'react';
import type { ShowcaseSection, PreambleNavItem } from './types';

/* ── Design tokens ──────────────────────────────────────────── */

const T = {
  mono: "'DM Mono', 'SF Mono', monospace",
  sans: "'DM Sans', -apple-system, sans-serif",
  textSecondary: '#4A5568',
  textMuted: '#7A8599',
  accentBlue: '#2B6CB0',
  accentGreen: '#25855A',
  accentAmber: '#B7791F',
  borderSubtle: '#E2E6EB',
  bgSurface: '#FFFFFF',
} as const;

const phaseColors: Record<string, string> = {
  interactive: T.accentBlue,
  execution: T.accentGreen,
  gate: T.accentAmber,
};

/* ── Styles ─────────────────────────────────────────────────── */

const navContainer: CSSProperties = {
  position: 'fixed',
  left: 0,
  top: 0,
  width: 220,
  height: '100vh',
  background: T.bgSurface,
  borderRight: `1px solid ${T.borderSubtle}`,
  paddingTop: 24,
  paddingLeft: 16,
  paddingRight: 16,
  boxSizing: 'border-box',
  overflowY: 'auto',
  zIndex: 100,
};

const listStyle: CSSProperties = {
  listStyle: 'none',
  margin: 0,
  padding: 0,
};

const groupLabel: CSSProperties = {
  fontFamily: T.mono,
  fontSize: '0.68rem',
  textTransform: 'uppercase',
  letterSpacing: '0.12em',
  color: T.textMuted,
  margin: '20px 0 6px',
  padding: 0,
};

function linkStyle(isActive: boolean): CSSProperties {
  return {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    fontFamily: T.sans,
    fontSize: '0.82rem',
    color: isActive ? T.accentBlue : T.textSecondary,
    fontWeight: isActive ? 500 : 400,
    textDecoration: 'none',
    padding: '5px 0',
    transition: 'color 0.15s ease',
    lineHeight: 1.35,
  };
}

function phaseDotStyle(phase?: string): CSSProperties {
  const color = phase ? phaseColors[phase] ?? T.textMuted : T.borderSubtle;
  return {
    width: 6,
    height: 6,
    borderRadius: '50%',
    background: color,
    flexShrink: 0,
  };
}

/* ── Component ──────────────────────────────────────────────── */

export interface ShowcaseNavProps {
  sections: ShowcaseSection[];
  activeId?: string;
  preambleNav?: PreambleNavItem[];
}

export function ShowcaseNav({ sections, activeId, preambleNav }: ShowcaseNavProps) {
  return (
    <nav style={navContainer} aria-label="Showcase navigation">
      <ul style={listStyle}>
        {preambleNav && preambleNav.length > 0 && (
          <>
            <li style={groupLabel}>Product Thinking</li>
            {preambleNav.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} style={linkStyle(item.id === activeId)}>
                  <span style={phaseDotStyle()} aria-hidden="true" />
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
            <li style={groupLabel}>Wireframes</li>
          </>
        )}
        {sections.map((section) => (
          <li key={section.id}>
            <a href={`#${section.id}`} style={linkStyle(section.id === activeId)}>
              <span style={phaseDotStyle(section.phase)} aria-hidden="true" />
              <span>{section.title}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
