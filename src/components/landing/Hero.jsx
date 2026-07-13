/**
 * Hero Section — The crown jewel of the QLine landing page.
 * Full viewport height with interactive dashboard mockup,
 * floating annotation cards, ambient glow, and particle effects.
 */
import React, { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play } from 'lucide-react';
import { useAnimateOnScroll } from '../../hooks/useAnimateOnScroll';

const styles = {
  section: {
    position: 'relative',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '120px 24px 80px',
    overflow: 'hidden',
    background: 'var(--bg-primary)',
  },

  /* Subtle grid pattern overlay */
  gridOverlay: {
    position: 'absolute',
    inset: 0,
    backgroundImage:
      'linear-gradient(rgba(15,23,42,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.02) 1px, transparent 1px)',
    backgroundSize: '60px 60px',
    pointerEvents: 'none',
    zIndex: 0,
  },

  /* Ambient glow behind the mockup */
  ambientGlow: {
    position: 'absolute',
    width: '900px',
    height: '600px',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -40%)',
    background:
      'radial-gradient(ellipse at center, rgba(2,132,199,0.05) 0%, rgba(99,102,241,0.03) 40%, transparent 70%)',
    filter: 'blur(60px)',
    pointerEvents: 'none',
    zIndex: 0,
  },

  content: {
    position: 'relative',
    zIndex: 2,
    textAlign: 'center',
    maxWidth: '820px',
    margin: '0 auto',
  },

  pill: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '6px 18px',
    borderRadius: '100px',
    background: 'rgba(15,23,42,0.04)',
    border: '1px solid var(--glass-border)',
    backdropFilter: 'blur(8px)',
    WebkitBackdropFilter: 'blur(8px)',
    color: 'var(--text-secondary)',
    fontSize: '14px',
    fontFamily: "'Inter', system-ui, sans-serif",
    fontWeight: 500,
    marginBottom: '32px',
    letterSpacing: '0.01em',
  },

  headline: {
    fontFamily: "'Inter', system-ui, sans-serif",
    fontSize: 'clamp(40px, 6vw, 72px)',
    fontWeight: 700,
    lineHeight: 1.05,
    color: 'var(--text-primary)',
    margin: '0 0 24px',
    letterSpacing: '-0.03em',
  },

  gradientText: {
    background: 'linear-gradient(135deg, #0284c7, #6366f1)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },

  subheadline: {
    fontFamily: "'Inter', system-ui, sans-serif",
    fontSize: 'clamp(16px, 2vw, 20px)',
    lineHeight: 1.6,
    color: 'var(--text-secondary)',
    margin: '0 auto 40px',
    maxWidth: '600px',
    fontWeight: 400,
  },

  ctaRow: {
    display: 'flex',
    gap: '16px',
    justifyContent: 'center',
    flexWrap: 'wrap',
    marginBottom: '80px',
  },

  btnPrimary: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '10px',
    padding: '14px 32px',
    borderRadius: '12px',
    background: 'linear-gradient(135deg, #0284c7, #6366f1)',
    color: '#fff',
    fontSize: '16px',
    fontFamily: "'Inter', system-ui, sans-serif",
    fontWeight: 600,
    textDecoration: 'none',
    border: 'none',
    cursor: 'pointer',
    transition: 'transform 200ms ease, box-shadow 200ms ease',
    boxShadow: 'var(--shadow-md)',
  },

  btnSecondary: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '10px',
    padding: '14px 32px',
    borderRadius: '12px',
    background: 'var(--bg-primary)',
    border: '1px solid var(--glass-border)',
    backdropFilter: 'blur(8px)',
    WebkitBackdropFilter: 'blur(8px)',
    color: 'var(--text-secondary)',
    fontSize: '16px',
    fontFamily: "'Inter', system-ui, sans-serif",
    fontWeight: 600,
    textDecoration: 'none',
    cursor: 'pointer',
    transition: 'transform 200ms ease, background 200ms ease',
  },

  /* === Dashboard Mockup === */
  mockupWrapper: {
    position: 'relative',
    zIndex: 2,
    maxWidth: '900px',
    margin: '0 auto',
    perspective: '2000px',
  },

  mockup: {
    background: 'var(--bg-primary)',
    border: '1px solid var(--glass-border)',
    borderRadius: '16px',
    backdropFilter: 'blur(8px)',
    WebkitBackdropFilter: 'blur(8px)',
    overflow: 'hidden',
    transform: 'rotateX(2deg) rotateY(-3deg)',
    boxShadow: 'var(--shadow-xl)',
    transition: 'transform 400ms ease',
  },

  titleBar: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '14px 20px',
    borderBottom: '1px solid var(--glass-border)',
    background: 'var(--bg-secondary)',
  },

  dot: (color) => ({
    width: '12px',
    height: '12px',
    borderRadius: '50%',
    background: color,
  }),

  titleBarText: {
    marginLeft: '12px',
    color: 'var(--text-tertiary)',
    fontSize: '13px',
    fontFamily: "'Inter', system-ui, sans-serif",
    fontWeight: 500,
  },

  mockupBody: {
    padding: '24px',
  },

  statsRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '16px',
    marginBottom: '24px',
  },

  statCard: (accentColor) => ({
    background: 'var(--bg-secondary)',
    border: '1px solid var(--glass-border)',
    borderRadius: '12px',
    padding: '16px 20px',
    textAlign: 'left',
    borderLeft: `3px solid ${accentColor}`,
  }),

  statLabel: {
    fontSize: '12px',
    color: 'var(--text-tertiary)',
    fontFamily: "'Inter', system-ui, sans-serif",
    fontWeight: 500,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    marginBottom: '4px',
  },

  statValue: {
    fontSize: '24px',
    fontWeight: 700,
    fontFamily: "'Inter', system-ui, sans-serif",
    color: 'var(--text-primary)',
  },

  queueTable: {
    width: '100%',
    borderCollapse: 'separate',
    borderSpacing: '0 6px',
  },

  tableHeader: {
    fontSize: '11px',
    color: 'var(--text-tertiary)',
    fontFamily: "'Inter', system-ui, sans-serif",
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    textAlign: 'left',
    padding: '8px 16px',
  },

  tableRow: {
    background: 'var(--bg-secondary)',
    borderRadius: '8px',
  },

  tableCell: {
    padding: '12px 16px',
    fontSize: '14px',
    fontFamily: "'Inter', system-ui, sans-serif",
    color: 'var(--text-secondary)',
    fontWeight: 500,
  },

  badge: (bg, color) => ({
    display: 'inline-block',
    padding: '4px 12px',
    borderRadius: '100px',
    fontSize: '12px',
    fontWeight: 600,
    fontFamily: "'Inter', system-ui, sans-serif",
    background: bg,
    color: color,
  }),

  /* Floating annotation cards */
  annotation: (top, left, right, bottom, delay) => ({
    position: 'absolute',
    padding: '10px 18px',
    borderRadius: '12px',
    background: 'var(--bg-primary)',
    border: '1px solid var(--glass-border)',
    backdropFilter: 'blur(8px)',
    WebkitBackdropFilter: 'blur(8px)',
    color: 'var(--text-primary)',
    fontSize: '14px',
    fontFamily: "'Inter', system-ui, sans-serif",
    fontWeight: 600,
    whiteSpace: 'nowrap',
    zIndex: 3,
    top: top || 'auto',
    left: left || 'auto',
    right: right || 'auto',
    bottom: bottom || 'auto',
    animation: `heroFloat 4s ease-in-out ${delay}s infinite`,
    boxShadow: 'var(--shadow-md)',
  }),

  /* Particles */
  particle: (size, top, left, delay, duration) => ({
    position: 'absolute',
    width: `${size}px`,
    height: `${size}px`,
    borderRadius: '50%',
    background: 'rgba(2,132,199,0.06)',
    top,
    left,
    animation: `heroFloat ${duration}s ease-in-out ${delay}s infinite`,
    pointerEvents: 'none',
    zIndex: 1,
  }),
};

/* Keyframe injection (once) */
const styleTag = document.createElement('style');
styleTag.textContent = `
  @keyframes heroFloat {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-12px); }
  }
  @media (prefers-reduced-motion: reduce) {
    @keyframes heroFloat {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(0); }
    }
    .hero-annotation-card {
      animation: none !important;
      transform: none !important;
    }
  }
  @media (max-width: 768px) {
    .hero-annotation-card {
      animation: none !important;
    }
  }
`;
if (!document.querySelector('[data-qline-hero-styles]')) {
  styleTag.setAttribute('data-qline-hero-styles', '');
  document.head.appendChild(styleTag);
}

const queueRows = [
  { token: 'Q-005', name: 'Amara Patel', status: 'In Progress', statusBg: 'rgba(16,185,129,0.15)', statusColor: '#10b981' },
  { token: 'Q-006', name: 'Marcus Chen', status: 'Waiting', statusBg: 'rgba(59,130,246,0.15)', statusColor: '#3b82f6' },
  { token: 'Q-007', name: 'Sofia Reyes', status: 'Waiting', statusBg: 'rgba(59,130,246,0.15)', statusColor: '#3b82f6' },
  { token: 'Q-008', name: 'James Okafor', status: 'Notified', statusBg: 'rgba(245,158,11,0.15)', statusColor: '#f59e0b' },
];

export function Hero() {
  const [scrollRef, isVisible] = useAnimateOnScroll({ threshold: 0.05 });
  const containerRef = useRef(null);
  const glowRef = useRef(null);
  const mockupRef = useRef(null);
  const ambientGlowRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Aurora Cursor Glow (Hardware accelerated transform)
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
        glowRef.current.style.opacity = '1';
      }

      // Interactive Gradient Mesh Background Parallax (Subtle)
      if (ambientGlowRef.current) {
        if (
          window.matchMedia('(prefers-reduced-motion: reduce)').matches || 
          window.innerWidth < 768
        ) {
          ambientGlowRef.current.style.transform = 'translate(-50%, -40%) translate3d(0, 0, 0)';
          return;
        }

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const percentX = (x - centerX) / centerX;
        const percentY = (y - centerY) / centerY;

        // Very gentle displacement (max 15px shift)
        const shiftX = percentX * 15;
        const shiftY = percentY * 15;

        ambientGlowRef.current.style.transform = `translate(-50%, -40%) translate3d(${shiftX}px, ${shiftY}px, 0)`;
      }
    };

    const handleMouseLeave = () => {
      if (glowRef.current) {
        glowRef.current.style.opacity = '0';
      }
      if (ambientGlowRef.current) {
        ambientGlowRef.current.style.transform = 'translate(-50%, -40%) translate3d(0, 0, 0)';
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
      container.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
        container.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []);

  const handleMockupMouseMove = (e) => {
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches || 
      window.innerWidth < 768 ||
      !mockupRef.current
    ) {
      return;
    }
    const rect = mockupRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const percentX = (x - centerX) / centerX;
    const percentY = (y - centerY) / centerY;

    // Gentle 3D Tilt (max 3.5 degrees extra tilt)
    const tiltX = percentY * -3.5;
    const tiltY = percentX * 3.5;

    mockupRef.current.style.transform = `rotateX(${2 + tiltX}deg) rotateY(${-3 + tiltY}deg) translateY(-4px)`;
    mockupRef.current.style.boxShadow = 'var(--shadow-2xl), 0 10px 30px rgba(2, 132, 199, 0.04)';
  };

  const handleMockupMouseLeave = () => {
    if (mockupRef.current) {
      mockupRef.current.style.transform = 'rotateX(2deg) rotateY(-3deg) translateY(0)';
      mockupRef.current.style.boxShadow = 'var(--shadow-xl)';
    }
  };

  const animStyle = (delay = 0) => ({
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
    transition: `opacity 700ms ease ${delay}ms, transform 700ms ease ${delay}ms`,
  });

  return (
    <section ref={(el) => { scrollRef.current = el; containerRef.current = el; }} style={styles.section}>
      {/* Grid overlay */}
      <div style={styles.gridOverlay} />

      {/* Ambient static glow */}
      <div
        ref={ambientGlowRef}
        style={{
          ...styles.ambientGlow,
          transition: 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      />

      {/* Interactive cursor-following blue glow (Aurora Cursor Glow) */}
      <div
        ref={glowRef}
        style={{
          position: 'absolute',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(2, 132, 199, 0.05) 0%, rgba(99, 102, 241, 0.02) 40%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(30px)',
          pointerEvents: 'none',
          zIndex: 1,
          left: 0,
          top: 0,
          transform: 'translate3d(-9999px, -9999px, 0) translate(-50%, -50%)',
          opacity: 0,
          transition: 'opacity 300ms ease, transform 120ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      />

      {/* Main content */}
      <div style={styles.content}>
        <div style={{ ...styles.pill, ...animStyle(0) }}>
          ✨ Over 450 patients served across local clinics
        </div>

        <h1 style={{ ...styles.headline, ...animStyle(100) }}>
          Your Time <span style={styles.gradientText}>Matters.</span>
        </h1>

        <p style={{ ...styles.subheadline, ...animStyle(200) }}>
          Join the queue remotely, track your position in real time,
          and arrive when it's your turn.
        </p>

        <div style={{ ...styles.ctaRow, ...animStyle(300) }}>
          <Link
            to="/dashboard"
            style={styles.btnPrimary}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            Start Free <ArrowRight size={18} />
          </Link>
          <Link
            to="/join"
            style={styles.btnSecondary}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <Play size={16} /> Try Patient Flow
          </Link>
        </div>
      </div>

      {/* Interactive Dashboard Mockup */}
      <div style={{ ...styles.mockupWrapper, ...animStyle(500) }}>
        {/* Floating annotation cards */}
        <div className="hero-annotation-card" style={styles.annotation('-20px', '-80px', 'auto', 'auto', 0)}>
          Live Updates ⚡
        </div>
        <div className="hero-annotation-card" style={styles.annotation('30%', 'auto', '-90px', 'auto', 0.6)}>
          Smart Queue 🧠
        </div>
        <div className="hero-annotation-card" style={styles.annotation('auto', '-60px', 'auto', '40px', 1.2)}>
          Zero Wait ⏱️
        </div>

        <div
          ref={mockupRef}
          style={{
            ...styles.mockup,
            transition: 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 450ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          onMouseMove={handleMockupMouseMove}
          onMouseLeave={handleMockupMouseLeave}
        >
          {/* Title bar with window dots */}
          <div style={styles.titleBar}>
            <div style={styles.dot('#ff5f57')} />
            <div style={styles.dot('#ffbd2e')} />
            <div style={styles.dot('#28c840')} />
            <span style={styles.titleBarText}>QLine — Queue Dashboard</span>
          </div>

          <div style={styles.mockupBody}>
            {/* Stat cards */}
            <div style={styles.statsRow}>
              <div style={styles.statCard('#3b82f6')}>
                <div style={styles.statLabel}>Waiting</div>
                <div style={styles.statValue}>12</div>
              </div>
              <div style={styles.statCard('#8b5cf6')}>
                <div style={styles.statLabel}>Current</div>
                <div style={styles.statValue}>Q-007</div>
              </div>
              <div style={styles.statCard('#10b981')}>
                <div style={styles.statLabel}>Completed</div>
                <div style={styles.statValue}>34</div>
              </div>
            </div>

            {/* Queue list table */}
            <table style={styles.queueTable}>
              <thead>
                <tr>
                  <th style={styles.tableHeader}>Token</th>
                  <th style={styles.tableHeader}>Patient</th>
                  <th style={styles.tableHeader}>Status</th>
                </tr>
              </thead>
              <tbody>
                {queueRows.map((row, i) => (
                  <tr key={i} style={styles.tableRow}>
                    <td style={{ ...styles.tableCell, color: '#8b5cf6', fontFamily: "'Inter', monospace" }}>
                      {row.token}
                    </td>
                    <td style={styles.tableCell}>{row.name}</td>
                    <td style={styles.tableCell}>
                      <span style={styles.badge(row.statusBg, row.statusColor)}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
