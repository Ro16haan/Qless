/**
 * HowItWorks Section — Three steps to zero wait times.
 * Step cards with connecting lines and gradient numbered indicators.
 */
import React from 'react';
import { useAnimateOnScroll } from '../../hooks/useAnimateOnScroll';
import { howItWorks } from '../../data/mockData';

const styles = {
  section: {
    position: 'relative',
    padding: '120px 24px',
    background: 'var(--bg-secondary)',
  },
  inner: {
    maxWidth: '1100px',
    margin: '0 auto',
  },
  header: {
    textAlign: 'center',
    marginBottom: '72px',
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
    background: 'linear-gradient(135deg, #0ea5e9, #0284c7)',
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
  stepsContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '32px',
    position: 'relative',
  },
  /* Connecting line (horizontal) */
  connectingLine: {
    position: 'absolute',
    top: '60px',
    left: '20%',
    right: '20%',
    height: '2px',
    background: 'linear-gradient(90deg, rgba(2,132,199,0.15), rgba(99,102,241,0.15), rgba(14,165,233,0.15))',
    zIndex: 0,
  },
  stepCard: {
    position: 'relative',
    zIndex: 1,
    background: 'var(--bg-primary)',
    border: '1px solid var(--glass-border)',
    borderRadius: '16px',
    padding: '40px 28px 32px',
    backdropFilter: 'blur(8px)',
    WebkitBackdropFilter: 'blur(8px)',
    textAlign: 'center',
    transition: 'transform 200ms ease, border-color 200ms ease',
  },
  stepNumber: {
    fontFamily: "'Inter', system-ui, sans-serif",
    fontSize: '48px',
    fontWeight: 800,
    background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-violet))',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    lineHeight: 1,
    marginBottom: '20px',
    letterSpacing: '-0.04em',
  },
  stepTitle: {
    fontFamily: "'Inter', system-ui, sans-serif",
    fontSize: '20px',
    fontWeight: 600,
    color: 'var(--text-primary)',
    margin: '0 0 12px',
    letterSpacing: '-0.01em',
  },
  stepDesc: {
    fontFamily: "'Inter', system-ui, sans-serif",
    fontSize: '14px',
    color: 'var(--text-secondary)',
    lineHeight: 1.65,
    margin: 0,
  },
};

/* Responsive */
const respTag = document.createElement('style');
respTag.textContent = `
  @media (max-width: 768px) {
    .qline-hiw-steps { grid-template-columns: 1fr !important; max-width: 400px; margin: 0 auto; }
    .qline-hiw-line { display: none !important; }
  }
`;
if (!document.querySelector('[data-qline-hiw-styles]')) {
  respTag.setAttribute('data-qline-hiw-styles', '');
  document.head.appendChild(respTag);
}

export function HowItWorks() {
  const [ref, isVisible] = useAnimateOnScroll({ threshold: 0.1 });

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
            Three steps to{' '}
            <span style={styles.gradientSpan}>zero wait times</span>
          </h2>
          <p style={styles.subtitle}>
            Getting started with QLine takes minutes, not days.
            Here's how your clinic transforms.
          </p>
        </div>

        <div className="qline-hiw-steps" style={styles.stepsContainer}>
          <div className="qline-hiw-line" style={styles.connectingLine} />
          {howItWorks.map((step, i) => (
            <div
              key={step.step}
              style={{ ...styles.stepCard, ...animStyle(150 + i * 120) }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.borderColor = 'var(--glass-border-hover)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'var(--glass-border)';
              }}
            >
              <div style={styles.stepNumber}>
                {String(step.step).padStart(2, '0')}
              </div>
              <h3 style={styles.stepTitle}>{step.title}</h3>
              <p style={styles.stepDesc}>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
