import { useEffect, useRef, useState, type CSSProperties } from 'react';
import type { ShowcaseConfig } from './types';
import { ShowcaseNav } from './ShowcaseNav';
import { ShowcaseSection } from './ShowcaseSection';

/* ── Design tokens ──────────────────────────────────────────── */

const T = {
  serif: "'Instrument Serif', Georgia, serif",
  mono: "'DM Mono', 'SF Mono', monospace",
  sans: "'DM Sans', -apple-system, sans-serif",
  bg: '#FAFBFC',
  bgSurface: '#FFFFFF',
  textPrimary: '#1A1A2E',
  textSecondary: '#4A5568',
  textMuted: '#7A8599',
  border: '#D0D5DD',
} as const;

/* ── Styles ─────────────────────────────────────────────────── */

const pageStyle: CSSProperties = {
  background: T.bg,
  minHeight: '100vh',
  fontFamily: T.sans,
  margin: 0,
};

const mainContent: CSSProperties = {
  marginLeft: 220,
  padding: '48px 64px',
  maxWidth: 1200,
  boxSizing: 'border-box',
};

const metaLine: CSSProperties = {
  fontFamily: T.mono,
  fontSize: '0.72rem',
  textTransform: 'uppercase',
  letterSpacing: '0.12em',
  color: T.textMuted,
  marginBottom: 12,
};

const titleStyle: CSSProperties = {
  fontFamily: T.serif,
  fontSize: 'clamp(2.4rem, 4vw, 3.8rem)',
  color: T.textPrimary,
  margin: 0,
  lineHeight: 1.15,
  fontWeight: 400,
};

const subtitleStyle: CSSProperties = {
  fontFamily: T.sans,
  fontSize: '1.15rem',
  color: T.textSecondary,
  fontWeight: 300,
  marginTop: 12,
  marginBottom: 0,
  lineHeight: 1.5,
};

const separator: CSSProperties = {
  height: 1,
  background: `linear-gradient(to right, transparent, ${T.border}, transparent)`,
  margin: '40px 0',
  border: 'none',
};

const sectionWrapper: CSSProperties = {
  marginBottom: 80,
};

const footerStyle: CSSProperties = {
  fontFamily: T.mono,
  fontSize: '0.72rem',
  color: T.textMuted,
  marginTop: 48,
  paddingTop: 24,
  borderTop: `1px solid ${T.border}`,
};

/* ── Component ──────────────────────────────────────────────── */

export interface ShowcasePageProps {
  config: ShowcaseConfig;
}

export function ShowcasePage({ config }: ShowcasePageProps) {
  const [activeId, setActiveId] = useState<string | undefined>(
    config.sections[0]?.id,
  );
  const sectionRefs = useRef<Map<string, HTMLElement>>(new Map());

  /* ── Intersection observer for active nav tracking ──────── */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
            break;
          }
        }
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0 },
    );

    for (const el of sectionRefs.current.values()) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [config.sections]);

  function registerRef(id: string, el: HTMLElement | null) {
    if (el) {
      sectionRefs.current.set(id, el);
    } else {
      sectionRefs.current.delete(id);
    }
  }

  return (
    <div style={pageStyle}>
      <ShowcaseNav sections={config.sections} activeId={activeId} preambleNav={config.preambleNav} />

      <main style={mainContent}>
        {/* Hero header */}
        <header>
          <div style={metaLine}>
            {config.meta.pdr} &middot; {config.meta.date}
          </div>
          <h1 style={titleStyle}>{config.title}</h1>
          <p style={subtitleStyle}>{config.subtitle}</p>
        </header>

        <hr style={separator} />

        {/* Preamble (e.g., PDR journey context) */}
        {config.preamble && (
          <div
            id="preamble"
            ref={(el) => registerRef('preamble', el)}
            style={{ marginBottom: 80 }}
            dangerouslySetInnerHTML={{ __html: config.preamble }}
          />
        )}

        {/* Wireframes heading */}
        {config.preamble && (
          <>
            <hr style={separator} />
            <h2 style={{
              fontFamily: T.serif,
              fontSize: '1.75rem',
              fontWeight: 400,
              color: T.textPrimary,
              marginBottom: 40,
            }}>Wireframes</h2>
          </>
        )}

        {/* Sections */}
        {config.sections.map((section) => (
          <div
            key={section.id}
            id={section.id}
            ref={(el) => registerRef(section.id, el)}
            style={sectionWrapper}
          >
            <ShowcaseSection section={section} />
          </div>
        ))}

        {/* Footer */}
        <footer style={footerStyle}>
          Generated {config.meta.date} from {config.meta.pdr}
        </footer>
      </main>
    </div>
  );
}
