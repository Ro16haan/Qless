/**
 * Pricing Section — Simple, transparent pricing.
 * 3 pricing cards with Pro card highlighted with gradient border.
 */
import React from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { useAnimateOnScroll } from '../../hooks/useAnimateOnScroll';
import { pricingPlans } from '../../data/mockData';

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
    background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-violet))',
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
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '24px',
    alignItems: 'start',
  },
  cardOuter: (highlighted) => ({
    position: 'relative',
    borderRadius: '20px',
    padding: highlighted ? '2px' : '0',
    background: highlighted
      ? 'linear-gradient(135deg, var(--accent-blue), var(--accent-violet))'
      : 'transparent',
    transform: highlighted ? 'scale(1.03)' : 'none',
    zIndex: highlighted ? 2 : 1,
  }),
  card: (highlighted) => ({
    background: highlighted ? 'var(--bg-primary)' : 'var(--bg-secondary)',
    border: highlighted ? 'none' : '1px solid var(--glass-border)',
    borderRadius: highlighted ? '18px' : '20px',
    padding: '40px 32px',
    backdropFilter: 'blur(8px)',
    WebkitBackdropFilter: 'blur(8px)',
    transition: 'transform 200ms ease',
    position: 'relative',
    height: '100%',
    boxSizing: 'border-box',
  }),
  popularBadge: {
    position: 'absolute',
    top: '-14px',
    left: '50%',
    transform: 'translateX(-50%)',
    padding: '6px 20px',
    borderRadius: '100px',
    background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-violet))',
    color: '#fff',
    fontSize: '12px',
    fontFamily: "'Inter', system-ui, sans-serif",
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    whiteSpace: 'nowrap',
    boxShadow: 'var(--shadow-sm)',
  },
  planName: {
    fontFamily: "'Inter', system-ui, sans-serif",
    fontSize: '20px',
    fontWeight: 600,
    color: 'var(--text-primary)',
    margin: '0 0 8px',
  },
  planDesc: {
    fontFamily: "'Inter', system-ui, sans-serif",
    fontSize: '14px',
    color: 'var(--text-tertiary)',
    margin: '0 0 24px',
    lineHeight: 1.5,
  },
  priceRow: {
    display: 'flex',
    alignItems: 'baseline',
    gap: '4px',
    marginBottom: '32px',
  },
  priceDollar: {
    fontFamily: "'Inter', system-ui, sans-serif",
    fontSize: '16px',
    fontWeight: 600,
    color: 'var(--text-secondary)',
  },
  priceAmount: {
    fontFamily: "'Inter', system-ui, sans-serif",
    fontSize: '48px',
    fontWeight: 800,
    color: 'var(--text-primary)',
    letterSpacing: '-0.04em',
    lineHeight: 1,
  },
  pricePeriod: {
    fontFamily: "'Inter', system-ui, sans-serif",
    fontSize: '15px',
    fontWeight: 500,
    color: 'var(--text-tertiary)',
  },
  featureList: {
    listStyle: 'none',
    padding: 0,
    margin: '0 0 32px',
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  featureItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    fontFamily: "'Inter', system-ui, sans-serif",
    fontSize: '14px',
    color: 'var(--text-secondary)',
    fontWeight: 500,
  },
  checkIcon: (highlighted) => ({
    flexShrink: 0,
    color: highlighted ? 'var(--accent-blue)' : '#10b981',
  }),
  btnPrimary: {
    display: 'block',
    width: '100%',
    padding: '14px 24px',
    borderRadius: '12px',
    background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-violet))',
    color: '#fff',
    fontSize: '15px',
    fontFamily: "'Inter', system-ui, sans-serif",
    fontWeight: 600,
    textDecoration: 'none',
    textAlign: 'center',
    border: 'none',
    cursor: 'pointer',
    transition: 'transform 200ms ease, box-shadow 200ms ease',
    boxShadow: 'var(--shadow-sm)',
    boxSizing: 'border-box',
  },
  btnSecondary: {
    display: 'block',
    width: '100%',
    padding: '14px 24px',
    borderRadius: '12px',
    background: 'var(--bg-primary)',
    border: '1px solid var(--glass-border)',
    color: 'var(--text-secondary)',
    fontSize: '15px',
    fontFamily: "'Inter', system-ui, sans-serif",
    fontWeight: 600,
    textDecoration: 'none',
    textAlign: 'center',
    cursor: 'pointer',
    transition: 'transform 200ms ease, background 200ms ease',
    boxSizing: 'border-box',
  },
};

/* Responsive */
const respTag = document.createElement('style');
respTag.textContent = `
  @media (max-width: 800px) {
    .qline-pricing-grid { grid-template-columns: 1fr !important; max-width: 420px; margin-left: auto; margin-right: auto; }
    .qline-pricing-highlighted { transform: none !important; }
  }
`;
if (!document.querySelector('[data-qline-pricing-styles]')) {
  respTag.setAttribute('data-qline-pricing-styles', '');
  document.head.appendChild(respTag);
}

export function Pricing() {
  const [ref, isVisible] = useAnimateOnScroll({ threshold: 0.1 });

  const animStyle = (delay = 0) => ({
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
    transition: `opacity 600ms ease ${delay}ms, transform 600ms ease ${delay}ms`,
  });

  return (
    <section id="pricing" ref={ref} style={styles.section}>
      <div style={styles.inner}>
        <div style={{ ...styles.header, ...animStyle(0) }}>
          <h2 style={styles.title}>
            Simple,{' '}
            <span style={styles.gradientSpan}>transparent pricing</span>
          </h2>
          <p style={styles.subtitle}>
            No hidden fees, no per-patient charges. Start free,
            upgrade when you're ready.
          </p>
        </div>

        <div className="qline-pricing-grid" style={styles.grid}>
          {pricingPlans.map((plan, i) => (
            <div
              key={plan.id}
              className={plan.highlighted ? 'qline-pricing-highlighted' : ''}
              style={{
                ...styles.cardOuter(plan.highlighted),
                ...animStyle(100 + i * 120),
              }}
            >
              {plan.highlighted && (
                <div style={styles.popularBadge}>Most Popular</div>
              )}
              <div style={styles.card(plan.highlighted)}>
                <h3 style={styles.planName}>{plan.name}</h3>
                <p style={styles.planDesc}>{plan.description}</p>

                <div style={styles.priceRow}>
                  {plan.price !== null ? (
                    <>
                      {plan.price > 0 && <span style={styles.priceDollar}>$</span>}
                      <span style={styles.priceAmount}>
                        {plan.price === 0 ? 'Free' : plan.price}
                      </span>
                      {plan.period && (
                        <span style={styles.pricePeriod}>{plan.period}</span>
                      )}
                    </>
                  ) : (
                    <span style={styles.priceAmount}>Custom</span>
                  )}
                </div>

                <ul style={styles.featureList}>
                  {plan.features.map((feature, j) => (
                    <li key={j} style={styles.featureItem}>
                      <Check size={16} style={styles.checkIcon(plan.highlighted)} />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  to="/dashboard"
                  style={plan.highlighted ? styles.btnPrimary : styles.btnSecondary}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    if (plan.highlighted) {
                      e.currentTarget.style.boxShadow = '0 0 30px rgba(59,130,246,0.4)';
                    } else {
                      e.currentTarget.style.background = 'rgba(0,0,0,0.04)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    if (plan.highlighted) {
                      e.currentTarget.style.boxShadow = '0 0 20px rgba(59,130,246,0.25)';
                    } else {
                      e.currentTarget.style.background = 'rgba(0,0,0,0.01)';
                    }
                  }}
                >
                  {plan.cta}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Pricing;
