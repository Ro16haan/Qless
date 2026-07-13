/**
 * Statistics Section — Full-width gradient background with
 * 4 animated stat counters in a row.
 */
import React, { useState, useEffect } from 'react';
import { useAnimateOnScroll } from '../../hooks/useAnimateOnScroll';
import { stats } from '../../data/mockData';

const styles = {
  section: {
    position: 'relative',
    padding: '80px 24px',
    background: 'linear-gradient(135deg, rgba(59,130,246,0.06) 0%, rgba(139,92,246,0.06) 50%, rgba(6,182,212,0.04) 100%)',
    overflow: 'hidden',
  },
  glowLeft: {
    position: 'absolute',
    width: '400px',
    height: '400px',
    top: '-100px',
    left: '-100px',
    background: 'radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)',
    filter: 'blur(60px)',
    pointerEvents: 'none',
  },
  glowRight: {
    position: 'absolute',
    width: '400px',
    height: '400px',
    bottom: '-100px',
    right: '-100px',
    background: 'radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)',
    filter: 'blur(60px)',
    pointerEvents: 'none',
  },
  divider: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: '1px',
    background: 'linear-gradient(90deg, transparent, var(--border-color), transparent)',
  },
  inner: {
    maxWidth: '1000px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '32px',
    position: 'relative',
    zIndex: 1,
  },
  stat: {
    textAlign: 'center',
    padding: '16px 0',
  },
  statValue: {
    fontFamily: "'Inter', system-ui, sans-serif",
    fontSize: 'clamp(32px, 5vw, 48px)',
    fontWeight: 800,
    color: 'var(--text-primary)',
    lineHeight: 1,
    marginBottom: '8px',
    letterSpacing: '-0.04em',
  },
  statLabel: {
    fontFamily: "'Inter', system-ui, sans-serif",
    fontSize: '14px',
    fontWeight: 500,
    color: 'var(--text-secondary)',
    margin: 0,
  },
};

/* Responsive */
const respTag = document.createElement('style');
respTag.textContent = `
  @media (max-width: 600px) {
    .qline-stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
  }
`;
if (!document.querySelector('[data-qline-stats-styles]')) {
  respTag.setAttribute('data-qline-stats-styles', '');
  document.head.appendChild(respTag);
}

/**
 * Extracts leading numeric value from stat strings like '2.4M+', '73%'
 */
function parseStatValue(val) {
  const match = val.match(/^([\d.]+)(.*)$/);
  if (!match) return { num: 0, suffix: val };
  return { num: parseFloat(match[1]), suffix: match[2] };
}

function AnimatedStat({ value, isVisible }) {
  const { num, suffix } = parseStatValue(value);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    const duration = 2000;
    const steps = 50;
    const increment = num / steps;
    let frame = 0;

    const interval = setInterval(() => {
      frame++;
      if (frame >= steps) {
        setCurrent(num);
        clearInterval(interval);
      } else {
        setCurrent(Math.min(frame * increment, num));
      }
    }, duration / steps);

    return () => clearInterval(interval);
  }, [isVisible, num]);

  const hasDecimal = String(num).includes('.');
  const decimals = hasDecimal ? String(num).split('.')[1].length : 0;
  const display = hasDecimal ? current.toFixed(decimals) : Math.round(current).toLocaleString();

  return (
    <div style={styles.statValue}>
      {display}{suffix}
    </div>
  );
}

export function Statistics() {
  const [ref, isVisible] = useAnimateOnScroll({ threshold: 0.2 });

  const animStyle = (delay = 0) => ({
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
    transition: `opacity 600ms ease ${delay}ms, transform 600ms ease ${delay}ms`,
  });

  return (
    <section ref={ref} style={styles.section}>
      <div style={{ ...styles.divider, top: 0 }} />
      <div style={styles.glowLeft} />
      <div style={styles.glowRight} />

      <div className="qline-stats-grid" style={styles.inner}>
        {stats.map((stat, i) => (
          <div key={i} style={{ ...styles.stat, ...animStyle(i * 100) }}>
            <AnimatedStat value={stat.value} isVisible={isVisible} />
            <p style={styles.statLabel}>{stat.label}</p>
          </div>
        ))}
      </div>

      <div style={{ ...styles.divider, bottom: 0 }} />
    </section>
  );
}

export default Statistics;
