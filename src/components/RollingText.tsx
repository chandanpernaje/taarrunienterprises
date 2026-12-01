import type { CSSProperties } from 'react';

interface RollingNavTextProps {
  label: string;
  hoverColor?: string;
  className?: string;
}

/**
 * Dual-layer vertical rolling text used in navigation links (Abox signature hover).
 * Requires parent element to carry `group` or `group/nav` class.
 */
export function RollingNavText({
  label,
  hoverColor = '#2E6F56',
  className = '',
}: RollingNavTextProps) {
  return (
    <span
      className={`relative inline-block overflow-hidden h-[1.2em] leading-[1.2] align-middle ${className}`}
    >
      <span className="block will-change-transform transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:-translate-y-[1.2em] group-focus-visible:-translate-y-[1.2em] group-hover/nav:-translate-y-[1.2em]">
        <span className="block h-[1.2em]">{label}</span>
        <span
          className="block h-[1.2em]"
          style={{ color: hoverColor }}
          aria-hidden="true"
        >
          {label}
        </span>
      </span>
    </span>
  );
}

interface StaggeredRollingLabelProps {
  text: string;
  revealColor?: string;
}

const CHAR_ROW_STYLE: CSSProperties = {
  display: 'inline-block',
  height: '1.35em',
  overflow: 'hidden',
  verticalAlign: 'middle',
  lineHeight: 1.35,
};

const CHAR_ITEM_STYLE: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  height: '1.35em',
  lineHeight: 1.35,
};

/**
 * Per-character staggered rolling hover label for CTA pill buttons.
 * Parent element must have `group` class and an accessible `aria-label` or visible text context.
 */
export function StaggeredRollingLabel({
  text,
  revealColor,
}: StaggeredRollingLabelProps) {
  const chars = Array.from(text);

  return (
    <span className="inline-flex items-center whitespace-nowrap" aria-hidden="true">
      {chars.map((char, idx) => {
        if (char === ' ') {
          return (
            <span
              key={`space-${idx}`}
              style={{ display: 'inline-block', width: '0.28em' }}
            />
          );
        }

        return (
          <span key={`${char}-${idx}`} style={CHAR_ROW_STYLE}>
            <span
              className="block will-change-transform transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:-translate-y-[1.35em] group-focus-visible:-translate-y-[1.35em]"
              style={{ transitionDelay: `${idx * 16}ms` }}
            >
              <span style={CHAR_ITEM_STYLE}>{char}</span>
              <span
                style={{
                  ...CHAR_ITEM_STYLE,
                  ...(revealColor ? { color: revealColor } : {}),
                }}
              >
                {char}
              </span>
            </span>
          </span>
        );
      })}
    </span>
  );
}
