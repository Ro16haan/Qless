/**
 * Testimonials Section — Loved by clinics everywhere.
 * 2×2 grid of testimonial cards with avatars, ratings, and quotes.
 */
import React from 'react';
import { Star } from 'lucide-react';
import { useAnimateOnScroll } from '../../hooks/useAnimateOnScroll';
import { testimonials } from '../../data/mockData';

const avatarColors = ['#0284c7', '#6366f1', '#0ea5e9', '#10b981'];

const styles = {
  section: {
    position: 'relative',
    padding: '120px 24px',
    background: 'var(--bg-secondary)',
  },
  inner: {
    maxWidth: '1000px',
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
    background: 'linear-gradient(135deg, var(--accent-violet), var(--accent-blue))',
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
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '24px',
  },
  card: {
    background: 'var(--bg-primary)',
    border: '1px solid var(--glass-border)',
    borderRadius: '16px',
    padding: '32px',
    backdropFilter: 'blur(8px)',
    WebkitBackdropFilter: 'blur(8px)',
    transition: 'transform 200ms ease, border-color 200ms ease',
    cursor: 'default',
  },
  cardTop: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    marginBottom: '20px',
  },
  avatar: (color) => ({
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    background: `${color}20`,
    border: `2px solid ${color}40`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: "'Inter', system-ui, sans-serif",
    fontSize: '16px',
    fontWeight: 700,
    color: color,
    flexShrink: 0,
  }),
  authorInfo: {
    flex: 1,
  },
  authorName: {
    fontFamily: "'Inter', system-ui, sans-serif",
    fontSize: '16px',
    fontWeight: 600,
    color: 'var(--text-primary)',
    margin: '0 0 2px',
  },
  authorRole: {
    fontFamily: "'Inter', system-ui, sans-serif",
    fontSize: '13px',
    color: 'var(--text-tertiary)',
    margin: 0,
  },
  stars: {
    display: 'flex',
    gap: '3px',
    marginBottom: '16px',
  },
  quote: {
    fontFamily: "'Inter', system-ui, sans-serif",
    fontSize: '15px',
    color: 'var(--text-secondary)',
    lineHeight: 1.7,
    margin: 0,
    fontStyle: 'italic',
  },
};

/* Responsive */
const respTag = document.createElement('style');
respTag.textContent = `
  @media (max-width: 700px) {
    .qline-testimonials-grid { grid-template-columns: 1fr !important; }
  }
`;
if (!document.querySelector('[data-qline-testimonials-styles]')) {
  respTag.setAttribute('data-qline-testimonials-styles', '');
  document.head.appendChild(respTag);
}

export function Testimonials() {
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
            Loved by clinics{' '}
            <span style={styles.gradientSpan}>everywhere</span>
          </h2>
          <p style={styles.subtitle}>
            Don't take our word for it. Here's what healthcare professionals
            say after switching to QLine.
          </p>
        </div>

        <div className="qline-testimonials-grid" style={styles.grid}>
          {testimonials.map((t, i) => (
            <div
              key={t.id}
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
              <div style={styles.cardTop}>
                <div style={styles.avatar(avatarColors[i % avatarColors.length])}>
                  {t.avatar}
                </div>
                <div style={styles.authorInfo}>
                  <p style={styles.authorName}>{t.name}</p>
                  <p style={styles.authorRole}>{t.role} · {t.clinic}</p>
                </div>
              </div>
              <div style={styles.stars}>
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={16} fill="#f59e0b" color="#f59e0b" />
                ))}
              </div>
              <p style={styles.quote}>"{t.quote}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
