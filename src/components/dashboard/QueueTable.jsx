/**
 * QueueTable — Responsive table of queue patients.
 *
 * Filter tabs: All, Waiting, Called, Completed, Skipped
 * Actions: Call, Skip, Complete with confirmation for skip.
 * Mobile: renders cards instead of table rows.
 */
import { useState, useMemo, useEffect } from 'react';
import { Phone, SkipForward, CheckCircle, Inbox } from 'lucide-react';
import { useQueue } from '../../contexts/QueueContext';
import { useToast } from '../../contexts/ToastContext';
import { formatRelativeTime, minutesSince } from '../../utils/formatTime';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import Modal from '../ui/Modal';
import EmptyState from '../ui/EmptyState';

const FILTERS = ['all', 'waiting', 'called', 'completed', 'skipped'];

function maskPhone(phone) {
  if (!phone || phone === 'Walk-in') return phone || '—';
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 7) return phone;
  const area = digits.slice(0, 3);
  const last = digits.slice(-4);
  return `(${area}) ***-${last}`;
}

function getStatusVariant(status) {
  switch (status) {
    case 'waiting': return 'blue';
    case 'called':
    case 'in-progress': return 'cyan';
    case 'completed': return 'green';
    case 'skipped': return 'orange';
    default: return 'gray';
  }
}

const styles = {
  wrapper: {
    fontFamily: "'Inter', system-ui, sans-serif",
  },
  card: {
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.06)',
    borderRadius: '16px',
    overflow: 'hidden',
    backdropFilter: 'blur(20px)',
  },
  header: {
    padding: '20px 24px 0',
  },
  headerTitle: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#ffffff',
    margin: '0 0 16px 0',
  },
  tabs: {
    display: 'flex',
    gap: '4px',
    padding: '0 24px 16px',
    overflowX: 'auto',
  },
  tab: {
    padding: '6px 14px',
    borderRadius: '8px',
    fontSize: '13px',
    fontWeight: '500',
    color: 'rgba(255,255,255,0.5)',
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 200ms ease',
    whiteSpace: 'nowrap',
    textTransform: 'capitalize',
  },
  tabActive: {
    color: '#ffffff',
    background: 'rgba(255,255,255,0.08)',
  },

  /* Desktop table */
  tableWrap: {
    overflowX: 'auto',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    minWidth: '700px',
  },
  th: {
    padding: '12px 16px',
    fontSize: '11px',
    fontWeight: '600',
    color: 'rgba(255,255,255,0.35)',
    textTransform: 'uppercase',
    letterSpacing: '0.8px',
    textAlign: 'left',
    borderBottom: '1px solid rgba(255,255,255,0.06)',
  },
  td: {
    padding: '14px 16px',
    fontSize: '14px',
    color: 'rgba(255,255,255,0.75)',
    borderBottom: '1px solid rgba(255,255,255,0.04)',
    verticalAlign: 'middle',
  },
  tokenCell: {
    fontFamily: "'Inter', monospace",
    fontWeight: '700',
    color: '#ffffff',
    fontSize: '14px',
  },
  nameCell: {
    fontWeight: '500',
    color: '#ffffff',
  },
  actionBtns: {
    display: 'flex',
    gap: '6px',
  },

  /* Mobile card layout */
  mobileCards: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    padding: '0 16px 16px',
  },
  mobileCard: {
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.06)',
    borderRadius: '12px',
    padding: '14px 16px',
  },
  mobileTop: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '10px',
  },
  mobileToken: {
    fontFamily: "'Inter', monospace",
    fontWeight: '700',
    fontSize: '15px',
    color: '#ffffff',
  },
  mobileName: {
    fontSize: '14px',
    color: 'rgba(255,255,255,0.7)',
    margin: '0 0 4px 0',
  },
  mobilePhone: {
    fontSize: '12px',
    color: 'rgba(255,255,255,0.4)',
    margin: '0 0 4px 0',
  },
  mobileWait: {
    fontSize: '12px',
    color: 'rgba(255,255,255,0.4)',
    margin: '0 0 10px 0',
  },
  mobileActions: {
    display: 'flex',
    gap: '6px',
  },

  /* Confirm modal */
  confirmText: {
    fontSize: '14px',
    color: 'rgba(255,255,255,0.7)',
    margin: '0 0 20px 0',
    lineHeight: 1.6,
  },
  confirmActions: {
    display: 'flex',
    gap: '10px',
    justifyContent: 'flex-end',
  },
};

export function QueueTable() {
  const { patients, callNext, skipPatient, completePatient } = useQueue();
  const toast = useToast();

  const [activeFilter, setActiveFilter] = useState('all');
  const [skipTarget, setSkipTarget] = useState(null);
  const [actionLoading, setActionLoading] = useState(null);

  // Use media query via state for mobile detection
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handler = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  const filtered = useMemo(() => {
    if (activeFilter === 'all') return patients;
    if (activeFilter === 'called') {
      return patients.filter(p => p.status === 'called' || p.status === 'in-progress');
    }
    return patients.filter(p => p.status === activeFilter);
  }, [patients, activeFilter]);

  async function handleCall(patient) {
    setActionLoading(patient.id);
    try {
      const next = await callNext(patient.id);
      if (next) {
        toast.success(`Called ${next.name} (${next.token})`);
      }
    } catch (err) {
      toast.error(err.message || 'Failed to call patient');
    } finally {
      setActionLoading(null);
    }
  }

  async function handleSkipConfirm() {
    if (!skipTarget) return;
    setActionLoading(skipTarget.id);
    try {
      await skipPatient(skipTarget.id);
      toast.success(`Skipped ${skipTarget.name}`);
      setSkipTarget(null);
    } catch (err) {
      toast.error(err.message || 'Failed to skip patient');
    } finally {
      setActionLoading(null);
    }
  }

  async function handleComplete(patient) {
    setActionLoading(patient.id);
    try {
      await completePatient(patient.id);
      toast.success(`Completed visit for ${patient.name}`);
    } catch (err) {
      toast.error(err.message || 'Failed to complete visit');
    } finally {
      setActionLoading(null);
    }
  }

  function renderActions(patient) {
    const isLoading = actionLoading === patient.id;

    if (patient.status === 'waiting') {
      return (
        <div style={isMobile ? styles.mobileActions : styles.actionBtns}>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleCall(patient)}
            loading={isLoading}
            disabled={isLoading}
            icon={<Phone style={{ width: '14px', height: '14px' }} />}
          >
            Call
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSkipTarget(patient)}
            disabled={isLoading}
            icon={<SkipForward style={{ width: '14px', height: '14px' }} />}
          >
            Skip
          </Button>
        </div>
      );
    }

    if (patient.status === 'called' || patient.status === 'in-progress') {
      return (
        <div style={isMobile ? styles.mobileActions : styles.actionBtns}>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleComplete(patient)}
            loading={isLoading}
            disabled={isLoading}
            icon={<CheckCircle style={{ width: '14px', height: '14px' }} />}
          >
            Complete
          </Button>
        </div>
      );
    }

    return <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.3)' }}>—</span>;
  }

  function renderDesktopTable() {
    return (
      <div style={styles.tableWrap}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Token</th>
              <th style={styles.th}>Patient Name</th>
              <th style={styles.th}>Phone</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Wait Time</th>
              <th style={styles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((patient) => (
              <tr key={patient.id} style={{ transition: 'background 200ms ease' }}>
                <td style={{ ...styles.td, ...styles.tokenCell }}>{patient.token}</td>
                <td style={{ ...styles.td, ...styles.nameCell }}>{patient.name}</td>
                <td style={styles.td}>{maskPhone(patient.phone)}</td>
                <td style={styles.td}>
                  <Badge variant={getStatusVariant(patient.status)}>
                    {patient.status === 'in-progress' ? 'Called' : patient.status}
                  </Badge>
                </td>
                <td style={styles.td}>{formatRelativeTime(patient.joinedAt)}</td>
                <td style={styles.td}>{renderActions(patient)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  function renderMobileCards() {
    return (
      <div style={styles.mobileCards}>
        {filtered.map((patient) => (
          <div key={patient.id} style={styles.mobileCard}>
            <div style={styles.mobileTop}>
              <span style={styles.mobileToken}>{patient.token}</span>
              <Badge variant={getStatusVariant(patient.status)}>
                {patient.status === 'in-progress' ? 'Called' : patient.status}
              </Badge>
            </div>
            <p style={styles.mobileName}>{patient.name}</p>
            <p style={styles.mobilePhone}>{maskPhone(patient.phone)}</p>
            <p style={styles.mobileWait}>
              Joined {formatRelativeTime(patient.joinedAt)} · {minutesSince(patient.joinedAt)} min wait
            </p>
            {renderActions(patient)}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        {/* Header */}
        <div style={styles.header}>
          <h3 style={styles.headerTitle}>Patient Queue</h3>
        </div>

        {/* Filter Tabs */}
        <div style={styles.tabs}>
          {FILTERS.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              style={{
                ...styles.tab,
                ...(activeFilter === filter ? styles.tabActive : {}),
              }}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Content */}
        {filtered.length === 0 ? (
          <div style={{ padding: '24px' }}>
            <EmptyState
              icon={<Inbox />}
              title="No patients found"
              description={
                activeFilter === 'all'
                  ? 'The queue is empty. Patients will appear here when they join.'
                  : `No patients with "${activeFilter}" status.`
              }
            />
          </div>
        ) : isMobile ? (
          renderMobileCards()
        ) : (
          renderDesktopTable()
        )}
      </div>

      {/* Skip Confirmation Modal */}
      <Modal
        isOpen={!!skipTarget}
        onClose={() => setSkipTarget(null)}
        title="Skip Patient"
      >
        <p style={styles.confirmText}>
          Are you sure you want to skip <strong style={{ color: '#ffffff' }}>{skipTarget?.name}</strong> ({skipTarget?.token})?
          They will be removed from the active queue.
        </p>
        <div style={styles.confirmActions}>
          <Button variant="ghost" onClick={() => setSkipTarget(null)}>
            Cancel
          </Button>
          <Button
            variant="danger"
            onClick={handleSkipConfirm}
            loading={actionLoading === skipTarget?.id}
            disabled={actionLoading === skipTarget?.id}
          >
            Skip Patient
          </Button>
        </div>
      </Modal>
    </div>
  );
}

export default QueueTable;
