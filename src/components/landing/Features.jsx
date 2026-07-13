/**
 * Features Section — 3×2 grid of feature cards.
 * Dynamic icon rendering from lucide-react.
 * Glass card styling with hover lift.
 */
import React from 'react';
import { Smartphone, Radio, LayoutDashboard, BarChart3, Bell, Shield, Zap } from 'lucide-react';

const iconMap = {
  Smartphone,
  Radio,
  LayoutDashboard,
  BarChart3,
  Bell,
  Shield,
  Zap,
};
import { useAnimateOnScroll } from '../../hooks/useAnimateOnScroll';
import { features } from '../../data/mockData';

const iconColors = ['#3b82f6', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444'];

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
    maxWidth: '540px',
    margin: '0 auto',
    lineHeight: 1.6,
  },

  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '24px',
  },

  card: {
    background: 'var(--bg-secondary)',
    border: '1px solid var(--glass-border)',
    borderRadius: '16px',
    padding: '32px 28px',
    backdropFilter: 'blur(8px)',
    WebkitBackdropFilter: 'blur(8px)',
    transition: 'transform 200ms ease, box-shadow 200ms ease, border-color 200ms ease',
    cursor: 'default',
  },

  iconCircle: (color) => ({
    width: '48px',
    height: '48px',
    borderRadius: '12px',
    background: `${color}15`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '20px',
  }),

  cardTitle: {
    fontFamily: "'Inter', system-ui, sans-serif",
    fontSize: '18px',
    fontWeight: 600,
    color: 'var(--text-primary)',
    margin: '0 0 10px',
    letterSpacing: '-0.01em',
  },

  cardDesc: {
    fontFamily: "'Inter', system-ui, sans-serif",
    fontSize: '14px',
    color: 'var(--text-secondary)',
    lineHeight: 1.65,
    margin: 0,
  },
};

/* Responsive style tag for grid */
const gridStyleTag = document.createElement('style');
gridStyleTag.textContent = `
  @media (max-width: 900px) {
    .qline-features-grid { grid-template-columns: repeat(2, 1fr) !important; }
  }
  @media (max-width: 600px) {
    .qline-features-grid { grid-template-columns: 1fr !important; }
  }
`;
if (!document.querySelector('[data-qline-features-styles]')) {
  gridStyleTag.setAttribute('data-qline-features-styles', '');
  document.head.appendChild(gridStyleTag);
}

export function Features() {
  const [ref, isVisible] = useAnimateOnScroll({ threshold: 0.1 });

  const animStyle = (delay = 0) => ({
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
    transition: `opacity 600ms ease ${delay}ms, transform 600ms ease ${delay}ms`,
  });

  return (
    <section id="features" ref={ref} style={styles.section}>
      <div style={styles.inner}>
        <div style={{ ...styles.header, ...animStyle(0) }}>
          <h2 style={styles.title}>
            Everything you need to{' '}
            <span style={styles.gradientSpan}>eliminate waiting</span>
          </h2>
          <p style={styles.subtitle}>
            A complete queue management platform designed for modern clinics.
            Powerful enough for hospitals, simple enough to start in minutes.
          </p>
        </div>

        <div className="qline-features-grid" style={styles.grid}>
          {features.map((feature, i) => {
            const IconComponent = iconMap[feature.icon] || Zap;
            const color = iconColors[i % iconColors.length];

            return (
              <div
                key={feature.id}
                style={{ ...styles.card, ...animStyle(100 + i * 80) }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-6px)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                  e.currentTarget.style.borderColor = 'var(--glass-border-hover)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.borderColor = 'var(--glass-border)';
                }}
              >
                <div style={styles.iconCircle(color)}>
                  <IconComponent size={22} color={color} />
                </div>
                <h3 style={styles.cardTitle}>{feature.title}</h3>
                <p style={styles.cardDesc}>{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Features;
