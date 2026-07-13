/**
 * QueueTracker — Patient-facing queue position tracker.
 *
 * Route: /queue/:token
 * Polls token status every 3 seconds via QueueContext.getTokenStatus().
 * Displays waiting, called, and completed states with animations.
 */
import { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Clock, Users, MapPin, Bell, CheckCircle, AlertCircle } from 'lucide-react';
import { useQueue } from '../../contexts/QueueContext';
import config from '../../config';
import ProgressRing from '../ui/ProgressRing';
import Skeleton from '../ui/Skeleton';
import Card from '../ui/Card';

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '32px 16px',
    background: 'var(--bg-secondary)',
    position: 'relative',
    overflow: 'hidden',
    fontFamily: "'Inter', system-ui, sans-serif",
  },
  glowOrb: {
    position: 'absolute',
    top: '-150px',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '500px',
    height: '500px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(2,132,199,0.05) 0%, transparent 70%)',
    filter: 'blur(80px)',
    pointerEvents: 'none',
  },
  header: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: '32px',
    position: 'relative',
    zIndex: 1,
  },
  logoMark: {
    width: '40px',
    height: '40px',
    borderRadius: '12px',
    background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-violet))',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '12px',
  },
  logoText: {
    fontSize: '18px',
    fontWeight: '700',
    color: '#ffffff',
  },
  clinicName: {
    fontSize: '13px',
    color: 'var(--text-secondary)',
    margin: 0,
  },
  content: {
    width: '100%',
    maxWidth: '480px',
    position: 'relative',
    zIndex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '20px',
  },

  /* Token Display */
  tokenCard: {
    textAlign: 'center',
    width: '100%',
  },
  tokenLabel: {
    fontSize: '12px',
    fontWeight: '600',
    color: 'var(--text-tertiary)',
    textTransform: 'uppercase',
    letterSpacing: '1.5px',
    margin: '0 0 8px 0',
  },
  tokenNumber: {
    fontSize: '56px',
    fontWeight: '800',
    color: 'var(--text-primary)',
    margin: '0 0 4px 0',
    letterSpacing: '-2px',
    textShadow: 'none',
    fontFamily: "'Inter', system-ui, sans-serif",
  },
  tokenName: {
    fontSize: '16px',
    color: 'var(--text-secondary)',
    margin: 0,
  },

  /* Position */
  positionCard: {
    textAlign: 'center',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '16px',
  },
  positionText: {
    fontSize: '14px',
    fontWeight: '500',
    color: 'var(--text-secondary)',
    margin: 0,
  },
  positionNumber: {
    fontSize: '32px',
    fontWeight: '700',
    color: 'var(--accent-blue)',
    margin: '0 0 4px 0',
  },
  aheadText: {
    fontSize: '13px',
    color: 'var(--text-tertiary)',
    margin: 0,
  },

  /* Status */
  statusRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '24px',
    width: '100%',
  },
  statusItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  statusDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    background: 'var(--accent-blue)',
    boxShadow: '0 0 8px rgba(2,132,199,0.4)',
    animation: 'pulse-dot 2s ease-in-out infinite',
  },
  statusLabel: {
    fontSize: '13px',
    fontWeight: '500',
    color: 'var(--text-secondary)',
  },
  waitItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  waitIcon: {
    width: '14px',
    height: '14px',
    color: 'var(--text-tertiary)',
  },
  waitText: {
    fontSize: '13px',
    color: 'var(--text-secondary)',
  },

  /* Arrival Card */
  arrivalCard: {
    width: '100%',
    background: 'rgba(16,185,129,0.06)',
    border: '1px solid rgba(16,185,129,0.18)',
    borderRadius: '16px',
    padding: '20px',
    textAlign: 'center',
    boxShadow: 'none',
  },
  arrivalIcon: {
    width: '24px',
    height: '24px',
    color: '#10b981',
    marginBottom: '8px',
  },
  arrivalTitle: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#10b981',
    margin: '0 0 4px 0',
  },
  arrivalSubtext: {
    fontSize: '13px',
    color: 'var(--text-secondary)',
    margin: 0,
  },

  /* Called State */
  calledContainer: {
    textAlign: 'center',
    width: '100%',
  },
  calledGlow: {
    width: '100%',
    background: 'rgba(16,185,129,0.04)',
    border: '1px solid rgba(16,185,129,0.15)',
    borderRadius: '20px',
    padding: '40px 24px',
    textAlign: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  calledGlowOrb: {
    position: 'absolute',
    top: '-50px',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '300px',
    height: '300px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(16,185,129,0.08) 0%, transparent 70%)',
    filter: 'blur(40px)',
    pointerEvents: 'none',
  },
  bellIcon: {
    width: '48px',
    height: '48px',
    color: '#10b981',
    marginBottom: '16px',
    animation: 'ring-bell 1s ease-in-out infinite',
  },
  calledTitle: {
    fontSize: '28px',
    fontWeight: '800',
    color: '#10b981',
    margin: '0 0 8px 0',
    letterSpacing: '-0.5px',
  },
  calledSubtext: {
    fontSize: '15px',
    color: 'var(--text-secondary)',
    margin: 0,
  },

  /* Completed State */
  completedContainer: {
    textAlign: 'center',
    width: '100%',
  },
  completedCard: {
    width: '100%',
    borderRadius: '20px',
    padding: '40px 24px',
    textAlign: 'center',
  },
  checkIcon: {
    width: '56px',
    height: '56px',
    color: '#10b981',
    marginBottom: '16px',
  },
  completedTitle: {
    fontSize: '24px',
    fontWeight: '700',
    color: 'var(--text-primary)',
    margin: '0 0 8px 0',
  },
  completedSubtext: {
    fontSize: '14px',
    color: 'var(--text-secondary)',
    margin: '0 0 24px 0',
  },
  homeLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '10px 20px',
    borderRadius: '10px',
    background: 'var(--bg-secondary)',
    border: '1px solid var(--glass-border)',
    color: 'var(--text-secondary)',
    textDecoration: 'none',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'all 200ms ease',
  },

  /* Error / Not Found */
  errorCard: {
    textAlign: 'center',
    width: '100%',
  },
  errorIcon: {
    width: '48px',
    height: '48px',
    color: '#ef4444',
    marginBottom: '16px',
  },
  errorTitle: {
    fontSize: '20px',
    fontWeight: '600',
    color: 'var(--text-primary)',
    margin: '0 0 8px 0',
  },
  errorSubtext: {
    fontSize: '14px',
    color: 'var(--text-tertiary)',
    margin: '0 0 24px 0',
  },

  /* Skeleton */
  skeletonWrapper: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '20px',
  },
};

// CSS keyframe injection for animations
const keyframeStyles = `
@keyframes pulse-dot {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.5; transform: scale(1.3); }
}
@keyframes ring-bell {
  0%, 100% { transform: rotate(0deg); }
  15% { transform: rotate(14deg); }
  30% { transform: rotate(-14deg); }
  45% { transform: rotate(10deg); }
  60% { transform: rotate(-6deg); }
  75% { transform: rotate(2deg); }
}
@keyframes pulse-border {
  0%, 100% { box-shadow: 0 0 20px rgba(16,185,129,0.15); }
  50% { box-shadow: 0 0 40px rgba(16,185,129,0.3); }
}
`;

function formatEstimatedWait(minutes) {
  if (minutes == null || minutes <= 0) return '—';
  if (minutes < 60) return `~${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `~${h}h ${m}min` : `~${h}h`;
}

export function QueueTracker() {
  const { token } = useParams();
  const { getTokenStatus } = useQueue();

  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const pollRef = useRef(null);
  const styleInjectedRef = useRef(false);

  // Inject keyframe styles once
  useEffect(() => {
    if (styleInjectedRef.current) return;
    styleInjectedRef.current = true;
    const styleEl = document.createElement('style');
    styleEl.textContent = keyframeStyles;
    document.head.appendChild(styleEl);
    return () => {
      document.head.removeChild(styleEl);
      styleInjectedRef.current = false;
    };
  }, []);

  // Poll token status
  useEffect(() => {
    let mounted = true;

    async function fetchStatus() {
      try {
        const data = await getTokenStatus(token);
        if (!mounted) return;
        if (!data) {
          setNotFound(true);
          setLoading(false);
          return;
        }
        setStatus(data);
        setNotFound(false);
        setLoading(false);

        // Stop polling if completed or skipped
        if (data.status === 'completed' || data.status === 'skipped') {
          if (pollRef.current) clearInterval(pollRef.current);
        }
      } catch {
        if (!mounted) return;
        setNotFound(true);
        setLoading(false);
      }
    }

    fetchStatus();
    pollRef.current = setInterval(fetchStatus, 3000);

    return () => {
      mounted = false;
      if (pollRef.current) clearInterval(pollRef.current);
    };
  }, [token, getTokenStatus]);

  // Compute position percentage for progress ring
  function getPositionPercent() {
    if (!status || !status.position) return 100;
    // Assume max ~20 people queue; higher position = lower %
    const maxQueue = 20;
    const pct = Math.max(0, Math.min(100, ((maxQueue - status.position) / maxQueue) * 100));
    return Math.round(pct);
  }

  // ─── Render Helpers ─────────────────────────────────────────

  function renderSkeleton() {
    return (
      <div style={styles.skeletonWrapper}>
        <Card>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <Skeleton width="80px" height="14px" />
            <Skeleton width="160px" height="56px" />
            <Skeleton width="120px" height="16px" />
          </div>
        </Card>
        <Card>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <Skeleton width="100px" height="100px" borderRadius="50%" />
            <Skeleton width="140px" height="24px" />
            <Skeleton width="180px" height="14px" />
          </div>
        </Card>
      </div>
    );
  }

  function renderNotFound() {
    return (
      <Card>
        <div style={styles.errorCard}>
          <AlertCircle style={styles.errorIcon} />
          <h2 style={styles.errorTitle}>Token Not Found</h2>
          <p style={styles.errorSubtext}>
            The token "{token}" doesn't exist or has expired.
          </p>
          <Link to="/join" style={styles.homeLink}>
            Return to Home
          </Link>
        </div>
      </Card>
    );
  }

  function renderWaiting() {
    const isSoonUp = status.shouldArrive || (status.position && status.position <= config.queue.notifyBeforePosition);

    return (
      <>
        {/* Token display */}
        <Card>
          <div className="token-display" style={styles.tokenCard}>
            <p style={styles.tokenLabel}>Your Token</p>
            <h1 style={styles.tokenNumber}>{status.token}</h1>
            <p style={styles.tokenName}>{status.name}</p>
          </div>
        </Card>

        {/* Position with Progress Ring */}
        <Card>
          <div className="queue-position" style={styles.positionCard}>
            <ProgressRing progress={getPositionPercent()} size={120} strokeWidth={8} />
            <div>
              <p style={styles.positionText}>Your Position</p>
              <h2 style={styles.positionNumber}>#{status.position || '—'}</h2>
              <p style={styles.aheadText}>
                {status.patientsAhead === 0
                  ? "You're next!"
                  : `${status.patientsAhead} patient${status.patientsAhead !== 1 ? 's' : ''} ahead of you`}
              </p>
            </div>
          </div>
        </Card>

        {/* Status row */}
        <div className="status-indicator" style={styles.statusRow}>
          <div style={styles.statusItem}>
            <div style={styles.statusDot} />
            <span style={styles.statusLabel}>Waiting</span>
          </div>
          <div style={styles.waitItem}>
            <Clock style={styles.waitIcon} />
            <span style={styles.waitText}>{formatEstimatedWait(status.estimatedWait)}</span>
          </div>
          <div style={styles.waitItem}>
            <Users style={styles.waitIcon} />
            <span style={styles.waitText}>{status.patientsAhead} ahead</span>
          </div>
        </div>

        {/* Arrival recommendation */}
        {isSoonUp && (
          <div className="arrival-card" style={styles.arrivalCard}>
            <MapPin style={styles.arrivalIcon} />
            <h3 style={styles.arrivalTitle}>Time to head to the clinic!</h3>
            <p style={styles.arrivalSubtext}>
              You'll be called shortly. Please make your way to the reception area.
            </p>
          </div>
        )}
      </>
    );
  }

  function renderCalled() {
    return (
      <div style={styles.calledContainer}>
        <div style={{ ...styles.calledGlow, animation: 'pulse-border 2s ease-in-out infinite' }}>
          <div style={styles.calledGlowOrb} />
          <Bell style={styles.bellIcon} />
          <h1 style={styles.calledTitle}>IT'S YOUR TURN!</h1>
          <p style={styles.calledSubtext}>Please proceed to the reception</p>
        </div>

        <div style={{ marginTop: '20px' }}>
          <Card>
            <div className="token-display" style={styles.tokenCard}>
              <p style={styles.tokenLabel}>Token</p>
              <h2 style={{ ...styles.tokenNumber, fontSize: '36px', textShadow: '0 0 40px rgba(16,185,129,0.4)' }}>
                {status.token}
              </h2>
              <p style={styles.tokenName}>{status.name}</p>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  function renderCompleted() {
    return (
      <div style={styles.completedContainer}>
        <Card>
          <div style={styles.completedCard}>
            <CheckCircle style={styles.checkIcon} />
            <h2 style={styles.completedTitle}>Visit Complete</h2>
            <p style={styles.completedSubtext}>
              Thank you for choosing {config.clinic.name}
            </p>
            <Link to="/join" style={styles.homeLink}>
              Back to Home
            </Link>
          </div>
        </Card>
      </div>
    );
  }

  // ─── Main Render ─────────────────────────────────────────

  function renderContent() {
    if (loading) return renderSkeleton();
    if (notFound) return renderNotFound();

    switch (status?.status) {
      case 'waiting':
        return renderWaiting();
      case 'called':
      case 'in-progress':
        return renderCalled();
      case 'completed':
        return renderCompleted();
      case 'skipped':
        return (
          <Card>
            <div style={styles.errorCard}>
              <AlertCircle style={{ ...styles.errorIcon, color: '#f59e0b' }} />
              <h2 style={styles.errorTitle}>You've Been Skipped</h2>
              <p style={styles.errorSubtext}>
                Please speak to the front desk if you've arrived.
              </p>
              <Link to="/join" style={styles.homeLink}>
                Rejoin Queue
              </Link>
            </div>
          </Card>
        );
      default:
        return renderNotFound();
    }
  }

  return (
    <div className="patient-container" style={styles.container}>
      <div style={styles.glowOrb} />

      {/* Header */}
      <div style={styles.header}>
        <div style={styles.logoMark}>
          <span style={styles.logoText}>Q</span>
        </div>
        <p style={styles.clinicName}>{config.clinic.name}</p>
      </div>

      {/* Content */}
      <div style={styles.content}>
        {renderContent()}
      </div>
    </div>
  );
}

export default QueueTracker;
