import type { CSSProperties } from 'react';

const tokens = {
  activeBg: '#2B6CB0',
  activeText: '#FFFFFF',
  inactiveBg: '#F0F2F5',
  inactiveText: '#4A5568',
  mono: "'DM Mono', 'SF Mono', monospace",
} as const;

const containerStyle: CSSProperties = {
  display: 'flex',
  gap: 6,
  flexWrap: 'wrap',
};

function pillStyle(isActive: boolean): CSSProperties {
  return {
    padding: '6px 14px',
    borderRadius: 6,
    border: 'none',
    background: isActive ? tokens.activeBg : tokens.inactiveBg,
    color: isActive ? tokens.activeText : tokens.inactiveText,
    fontFamily: tokens.mono,
    fontSize: '0.75rem',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    cursor: 'pointer',
    transition: 'background 0.15s ease, color 0.15s ease',
    lineHeight: 1.4,
    whiteSpace: 'nowrap',
  };
}

export interface StateToggleProps {
  states: string[];
  active: string;
  onSelect: (s: string) => void;
}

export function StateToggle({ states, active, onSelect }: StateToggleProps) {
  return (
    <div style={containerStyle} role="tablist" aria-label="Wireframe state">
      {states.map((name) => (
        <button
          key={name}
          type="button"
          role="tab"
          aria-selected={name === active}
          style={pillStyle(name === active)}
          onClick={() => onSelect(name)}
        >
          {name}
        </button>
      ))}
    </div>
  );
}
