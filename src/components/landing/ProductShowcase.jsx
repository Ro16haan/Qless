/**
 * ProductShowcase Section — Detailed dashboard mockup
 * with sidebar, queue table, and floating metric cards.
 */
import React from 'react';
import { useAnimateOnScroll } from '../../hooks/useAnimateOnScroll';

const sidebarItems = [
  { label: 'Dashboard', active: true },
  { label: 'Queue', active: false },
  { label: 'Patients', active: false },
  { label: 'Analytics', active: false },
  { label: 'Settings', active: false },
];

const tableData = [
  { token: 'Q-012', name: 'Olivia Rahman', time: '2 min', status: 'In Progress', statusColor: '#10b981' },
  { token: 'Q-013', name: 'David Kimura', time: '8 min', status: 'Waiting', statusColor: '#0284c7' },
  { token: 'Q-014', name: 'Priya Sharma', time: '12 min', status: 'Waiting', statusColor: '#0284c7' },
  { token: 'Q-015', name: 'Alex Okonkwo', time: '18 min', status: 'Notified', statusColor: '#f59e0b' },
  { token: 'Q-016', name: 'Maria Santos', time: '22 min', status: 'Waiting', statusColor: '#0284c7' },
  { token: 'Q-017', name: 'Chen Wei', time: '25 min', status: 'Queued', statusColor: '#64748b' },
];

const styles = {
  section: {
    position: 'relative',
    padding: '120px 24px',
    background: 'var(--bg-primary)',
    overflow: 'hidden',
  },
  glow: {
    position: 'absolute',
    width: '1000px',
    height: '600px',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    background: 'radial-gradient(ellipse at center, rgba(99,102,241,0.03) 0%, rgba(2,132,199,0.02) 50%, transparent 70%)',
    filter: 'blur(80px)',
    pointerEvents: 'none',
  },
  inner: {
    maxWidth: '1100px',
    margin: '0 auto',
    position: 'relative',
    zIndex: 1,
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
    background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-cyan))',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },
  subtitle: {
    fontFamily: "'Inter', system-ui, sans-serif",
    fontSize: '18px',
    color: 'var(--text-secondary)',
    maxWidth: '500px',
    margin: '0 auto',
    lineHeight: 1.6,
  },
  mockupContainer: {
    position: 'relative',
    perspective: '2000px',
  },
  dashboardMockup: {
    display: 'grid',
    gridTemplateColumns: '200px 1fr',
    background: 'var(--bg-primary)',
    border: '1px solid var(--glass-border)',
    borderRadius: '16px',
    overflow: 'hidden',
    backdropFilter: 'blur(8px)',
    WebkitBackdropFilter: 'blur(8px)',
    boxShadow: 'var(--shadow-xl)',
    minHeight: '420px',
  },
  sidebar: {
    borderRight: '1px solid var(--glass-border)',
    padding: '24px 0',
    background: 'var(--bg-secondary)',
  },
  sidebarLogo: {
    fontFamily: "'Inter', system-ui, sans-serif",
    fontSize: '18px',
    fontWeight: 700,
    color: 'var(--text-primary)',
    padding: '0 20px 24px',
    borderBottom: '1px solid var(--glass-border)',
    marginBottom: '16px',
  },
  sidebarItem: (active) => ({
    display: 'block',
    padding: '10px 20px',
    fontFamily: "'Inter', system-ui, sans-serif",
    fontSize: '14px',
    fontWeight: 500,
    color: active ? 'var(--text-primary)' : 'var(--text-tertiary)',
    background: active ? 'var(--accent-blue-dim)' : 'transparent',
    borderLeft: active ? '2px solid var(--accent-blue)' : '2px solid transparent',
    cursor: 'default',
    transition: 'color 200ms ease',
  }),
  mainArea: {
    padding: '24px',
  },
  mainHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '24px',
  },
  mainTitle: {
    fontFamily: "'Inter', system-ui, sans-serif",
    fontSize: '20px',
    fontWeight: 600,
    color: 'var(--text-primary)',
    margin: 0,
  },
  liveIndicator: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontFamily: "'Inter', system-ui, sans-serif",
    fontSize: '13px',
    fontWeight: 500,
    color: 'var(--accent-emerald)',
  },
  liveDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    background: 'var(--accent-emerald)',
    boxShadow: '0 0 8px rgba(16,185,129,0.4)',
  },
  table: {
    width: '100%',
    borderCollapse: 'separate',
    borderSpacing: '0 4px',
  },
  th: {
    fontSize: '11px',
    color: 'var(--text-tertiary)',
    fontFamily: "'Inter', system-ui, sans-serif",
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    textAlign: 'left',
    padding: '8px 14px',
  },
  td: {
    padding: '10px 14px',
    fontSize: '13px',
    fontFamily: "'Inter', system-ui, sans-serif",
    color: 'var(--text-secondary)',
    fontWeight: 500,
    background: 'var(--bg-secondary)',
  },
  tdFirst: {
    borderRadius: '8px 0 0 8px',
  },
  tdLast: {
    borderRadius: '0 8px 8px 0',
  },
  badge: (color) => ({
    display: 'inline-block',
    padding: '3px 10px',
    borderRadius: '100px',
    fontSize: '11px',
    fontWeight: 600,
    fontFamily: "'Inter', system-ui, sans-serif",
    background: `${color}18`,
    color: color,
  }),
  tokenCell: {
    color: 'var(--accent-violet)',
    fontFamily: "'Inter', monospace, system-ui",
  },
  /* Floating metric cards */
  metricCard: (top, right, left, bottom, delay) => ({
    position: 'absolute',
    padding: '16px 22px',
    borderRadius: '14px',
    background: 'var(--bg-primary)',
    border: '1px solid var(--glass-border)',
    backdropFilter: 'blur(8px)',
    WebkitBackdropFilter: 'blur(8px)',
    zIndex: 2,
    top: top || 'auto',
    right: right || 'auto',
    left: left || 'auto',
    bottom: bottom || 'auto',
    boxShadow: 'var(--shadow-md)',
    animation: `heroFloat 4s ease-in-out ${delay}s infinite`,
  }),
  metricValue: {
    fontFamily: "'Inter', system-ui, sans-serif",
    fontSize: '22px',
    fontWeight: 700,
    color: 'var(--text-primary)',
    margin: 0,
  },
  metricLabel: {
    fontFamily: "'Inter', system-ui, sans-serif",
    fontSize: '12px',
    fontWeight: 500,
    color: 'var(--text-tertiary)',
    margin: '4px 0 0',
  },
};

/* Responsive styles */
const responsiveTag = document.createElement('style');
responsiveTag.textContent = `
  @keyframes heroFloat {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-10px); }
  }
  @media (prefers-reduced-motion: reduce) {
    @keyframes heroFloat {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(0); }
    }
  }
  @media (max-width: 768px) {
    .qline-showcase-dashboard { grid-template-columns: 1fr !important; }
    .qline-showcase-sidebar { display: none !important; }
    .qline-showcase-metric { display: none !important; }
  }
`;
if (!document.querySelector('[data-qline-showcase-styles]')) {
  responsiveTag.setAttribute('data-qline-showcase-styles', '');
  document.head.appendChild(responsiveTag);
}

export function ProductShowcase() {
  const [ref, isVisible] = useAnimateOnScroll({ threshold: 0.1 });

  const animStyle = (delay = 0) => ({
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
    transition: `opacity 700ms ease ${delay}ms, transform 700ms ease ${delay}ms`,
  });

  return (
    <section ref={ref} style={styles.section}>
      <div style={styles.glow} />
      <div style={styles.inner}>
        <div style={{ ...styles.header, ...animStyle(0) }}>
          <h2 style={styles.title}>
            A dashboard built for{' '}
            <span style={styles.gradientSpan}>speed</span>
          </h2>
          <p style={styles.subtitle}>
            See every patient, every status, every metric — all in one glance.
            Designed for the pace of modern clinics.
          </p>
        </div>

        <div style={{ ...styles.mockupContainer, ...animStyle(200) }}>
          {/* Floating metrics */}
          <div className="qline-showcase-metric" style={styles.metricCard('15%', '-60px', 'auto', 'auto', 0)}>
            <p style={styles.metricValue}>8 min</p>
            <p style={styles.metricLabel}>Avg Wait Time</p>
          </div>
          <div className="qline-showcase-metric" style={styles.metricCard('auto', 'auto', '-50px', '20%', 0.8)}>
            <p style={styles.metricValue}>4.9/5</p>
            <p style={styles.metricLabel}>Satisfaction</p>
          </div>

          <div className="qline-showcase-dashboard" style={styles.dashboardMockup}>
            {/* Sidebar */}
            <div className="qline-showcase-sidebar" style={styles.sidebar}>
              <div style={styles.sidebarLogo}>QLine</div>
              {sidebarItems.map((item, i) => (
                <div key={i} style={styles.sidebarItem(item.active)}>
                  {item.label}
                </div>
              ))}
            </div>

            {/* Main area */}
            <div style={styles.mainArea}>
              <div style={styles.mainHeader}>
                <h3 style={styles.mainTitle}>Active Queue</h3>
                <div style={styles.liveIndicator}>
                  <div style={styles.liveDot} />
                  Live
                </div>
              </div>

              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Token</th>
                    <th style={styles.th}>Patient</th>
                    <th style={styles.th}>Est. Wait</th>
                    <th style={styles.th}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {tableData.map((row, i) => (
                    <tr key={i}>
                      <td style={{ ...styles.td, ...styles.tdFirst, ...styles.tokenCell }}>
                        {row.token}
                      </td>
                      <td style={styles.td}>{row.name}</td>
                      <td style={styles.td}>{row.time}</td>
                      <td style={{ ...styles.td, ...styles.tdLast }}>
                        <span style={styles.badge(row.statusColor)}>{row.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductShowcase;
