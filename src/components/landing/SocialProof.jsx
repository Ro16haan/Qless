/**
 * SocialProof Section — Trusted by forward-thinking clinics.
 * Displays clinic names with muted styling and horizontal scroll on mobile.
 */
import React from 'react';
import { useAnimateOnScroll } from '../../hooks/useAnimateOnScroll';
import { socialProofLogos } from '../../data/mockData';

const styles = {
  section: {
    position: 'relative',
    padding: '48px 24px',
    background: 'var(--bg-primary)',
    overflow: 'hidden',
  },

  divider: {
    width: '100%',
    height: '1px',
    background: 'linear-gradient(90deg, transparent, var(--glass-border), transparent)',
  },

  inner: {
    maxWidth: '1100px',
    margin: '0 auto',
    padding: '40px 0',
    textAlign: 'center',
  },

  label: {
    fontFamily: "'Inter', system-ui, sans-serif",
    fontSize: '13px',
    fontWeight: 500,
    color: 'var(--text-tertiary)',
    textTransform: 'uppercase',
    letterSpacing: '0.12em',
    marginBottom: '32px',
  },

  logosRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '48px',
    flexWrap: 'wrap',
    overflowX: 'auto',
    WebkitOverflowScrolling: 'touch',
    scrollbarWidth: 'none',
    msOverflowStyle: 'none',
  },

  logoItem: {
    fontFamily: "'Inter', system-ui, sans-serif",
    fontSize: '16px',
    fontWeight: 600,
    color: 'var(--text-disabled)',
    whiteSpace: 'nowrap',
    letterSpacing: '-0.01em',
    transition: 'color 200ms ease',
    cursor: 'default',
    flexShrink: 0,
  },
};

export function SocialProof() {
  const [ref, isVisible] = useAnimateOnScroll({ threshold: 0.2 });

  const animStyle = (delay = 0) => ({
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
    transition: `opacity 600ms ease ${delay}ms, transform 600ms ease ${delay}ms`,
  });

  return (
    <section ref={ref} style={styles.section}>
      <div style={styles.divider} />
      <div style={styles.inner}>
        <p style={{ ...styles.label, ...animStyle(0) }}>
          Trusted by forward-thinking clinics
        </p>
        <div style={{ ...styles.logosRow, ...animStyle(150) }}>
          {socialProofLogos.map((name, i) => (
            <span
              key={i}
              style={styles.logoItem}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--text-secondary)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-disabled)'; }}
            >
              {name}
            </span>
          ))}
        </div>
      </div>
      <div style={styles.divider} />
    </section>
  );
}

export default SocialProof;
