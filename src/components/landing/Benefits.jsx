/**
 * Benefits Section — Real results from real clinics.
 * 4 animated metric counters in glass cards.
 */
import React, { useState, useEffect } from 'react';
import { useAnimateOnScroll } from '../../hooks/useAnimateOnScroll';
import { benefits } from '../../data/mockData';

const styles = {
  section: {
    position: 'relative',
    padding: '120px 24px',
    background: 'var(--bg-primary)',
  },
  inner: {
    maxWidth: '1100px',
    margin: '0 auto',
  },
  header: {
    textAlign: 'center',
    marginBottom: '64px',
  },
  title: {
    fontFamily: "'Inter', system-ui, sans-serif",
    fontSize: 'clamp(28px, 4vw, 44px)',
    fontWeight: 700,
    color: 'var(--text-primary)',
    margin: '0 0 16px',
    letterSpacing: '-0.03em',
    lineHeight: 1.15,
  },
  gradientSpan: {
    background: 'linear-gradient(135deg, #10b981, #0284c7)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },
  subtitle: {
    fontFamily: "'Inter', system-ui, sans-serif",
    fontSize: '18px',
    color: 'var(--text-secondary)',
    maxWidth: '480px',
    margin: '0 auto',
    lineHeight: 1.6,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '24px',
  },
  card: {
    background: 'var(--bg-secondary)',
    border: '1px solid var(--glass-border)',
    borderRadius: '16px',
    padding: '40px 24px',
    backdropFilter: 'blur(8px)',
    WebkitBackdropFilter: 'blur(8px)',
    textAlign: 'center',
    transition: 'transform 200ms ease, border-color 200ms ease',
    cursor: 'default',
  },
  metricValue: {
    fontFamily: "'Inter', system-ui, sans-serif",
    fontSize: 'clamp(36px, 5vw, 52px)',
    fontWeight: 800,
    background: 'linear-gradient(135deg, #0284c7, #6366f1)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    lineHeight: 1,
    marginBottom: '12px',
    letterSpacing: '-0.04em',
  },
  metricLabel: {
    fontFamily: "'Inter', system-ui, sans-serif",
    fontSize: '14px',
    fontWeight: 500,
    color: 'var(--text-secondary)',
    lineHeight: 1.5,
    margin: 0,
  },
};

/* Responsive */
const respTag = document.createElement('style');
respTag.textContent = `
  @media (max-width: 900px) {
    .qline-benefits-grid { grid-template-columns: repeat(2, 1fr) !important; }
  }
  @media (max-width: 500px) {
    .qline-benefits-grid { grid-template-columns: 1fr !important; }
  }
`;
if (!document.querySelector('[data-qline-benefits-styles]')) {
  respTag.setAttribute('data-qline-benefits-styles', '');
  document.head.appendChild(respTag);
}

/**
 * Parses a metric string like '73%' or '4x' and extracts
 * the numeric part plus the suffix for animation.
 */
function parseMetric(metric) {
  const match = metric.match(/^([\d.]+)(.*)$/);
  if (!match) return { num: 0, suffix: metric };
  return { num: parseFloat(match[1]), suffix: match[2] };
}

function AnimatedMetric({ metric, isVisible }) {
  const { num, suffix } = parseMetric(metric);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    const duration = 1800;
    const steps = 60;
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

  const display = Number.isInteger(num)
    ? Math.round(current)
    : current.toFixed(num < 10 ? 1 : 0);

  return <div style={styles.metricValue}>{display}{suffix}</div>;
}

export function Benefits() {
  const [ref, isVisible] = useAnimateOnScroll({ threshold: 0.15 });

  const animStyle = (delay = 0) => ({
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
    transition: `opacity 600ms ease ${delay}ms, transform 600ms ease ${delay}ms`,
  });

  return (
    <section ref={ref} style={styles.section}>
      <div style={styles.inner}>
        <div style={{ ...styles.header, ...animStyle(0) }}>
          <h2 style={styles.title}>
            Real results from{' '}
            <span style={styles.gradientSpan}>real clinics</span>
          </h2>
          <p style={styles.subtitle}>
            These aren't projections — they're measured outcomes from
            clinics that switched to QLine.
          </p>
        </div>

        <div className="qline-benefits-grid" style={styles.grid}>
          {benefits.map((benefit, i) => (
            <div
              key={i}
              style={{ ...styles.card, ...animStyle(100 + i * 100) }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.borderColor = 'var(--glass-border-hover)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'var(--glass-border)';
              }}
            >
              <AnimatedMetric metric={benefit.metric} isVisible={isVisible} />
              <p style={styles.metricLabel}>{benefit.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Benefits;
