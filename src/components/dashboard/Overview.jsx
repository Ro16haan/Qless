/**
 * Overview — Main dashboard page.
 *
 * Route: /dashboard
 * Displays queue stats, action buttons, and QueueTable.
 * Add Walk-In modal for quick patient registration.
 */
import { useState } from 'react';
import { Users, UserCheck, CheckCircle, Clock, UserPlus, PhoneForwarded } from 'lucide-react';
import { useQueue } from '../../contexts/QueueContext';
import { useToast } from '../../contexts/ToastContext';
import { formatWaitTime } from '../../utils/formatTime';
import StatCard from '../ui/StatCard';
import Button from '../ui/Button';
import Modal from '../ui/Modal';
import Input from '../ui/Input';
import QueueTable from './QueueTable';

const styles = {
  page: {
    padding: '32px 24px',
    fontFamily: "'Inter', system-ui, sans-serif",
    minHeight: '100%',
  },
  topBar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '28px',
    flexWrap: 'wrap',
    gap: '16px',
  },
  title: {
    fontSize: '24px',
    fontWeight: '700',
    color: 'var(--text-primary)',
    margin: 0,
    letterSpacing: '-0.5px',
  },
  actions: {
    display: 'flex',
    gap: '10px',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '16px',
    marginBottom: '28px',
  },
  modalForm: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  fieldGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  label: {
    fontSize: '13px',
    fontWeight: '500',
    color: 'var(--text-secondary)',
  },
  modalActions: {
    display: 'flex',
    gap: '10px',
    justifyContent: 'flex-end',
    marginTop: '8px',
  },
};

export function Overview() {
  const { stats, loading, callNext, addWalkIn } = useQueue();
  const toast = useToast();

  const [showModal, setShowModal] = useState(false);
  const [walkInName, setWalkInName] = useState('');
  const [walkInPhone, setWalkInPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [callingNext, setCallingNext] = useState(false);

  async function handleCallNext() {
    setCallingNext(true);
    try {
      const patient = await callNext();
      if (patient) {
        toast.success(`Called ${patient.name} (${patient.token})`);
      } else {
        toast.info('No patients waiting in the queue');
      }
    } catch (err) {
      toast.error(err.message || 'Failed to call next patient');
    } finally {
      setCallingNext(false);
    }
  }

  async function handleAddWalkIn(e) {
    e.preventDefault();
    if (!walkInName.trim()) {
      toast.warning('Please enter patient name');
      return;
    }
    setSubmitting(true);
    try {
      const patient = await addWalkIn({
        name: walkInName.trim(),
        phone: walkInPhone.trim() || 'Walk-in',
      });
      toast.success(`${patient.name} added as walk-in (${patient.token})`);
      setShowModal(false);
      setWalkInName('');
      setWalkInPhone('');
    } catch (err) {
      toast.error(err.message || 'Failed to add walk-in');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div style={styles.page}>
      {/* Top Bar */}
      <div style={styles.topBar}>
        <h1 style={styles.title}>Queue Overview</h1>
        <div style={styles.actions}>
          <Button
            variant="secondary"
            onClick={() => setShowModal(true)}
            icon={<UserPlus style={{ width: '16px', height: '16px' }} />}
          >
            Add Walk-In
          </Button>
          <Button
            variant="primary"
            onClick={handleCallNext}
            loading={callingNext}
            disabled={callingNext}
            icon={<PhoneForwarded style={{ width: '16px', height: '16px' }} />}
          >
            Call Next
          </Button>
        </div>
      </div>

      {/* Stat Cards */}
      <div style={styles.statsGrid}>
        <StatCard
          title="Waiting"
          value={loading ? '—' : stats.waiting}
          icon={<Users />}
          color="#3b82f6"
        />
        <StatCard
          title="Current"
          value={loading ? '—' : (stats.currentPatient?.name || '—')}
          icon={<UserCheck />}
          color="#06b6d4"
        />
        <StatCard
          title="Completed Today"
          value={loading ? '—' : stats.completedToday}
          icon={<CheckCircle />}
          color="#10b981"
        />
        <StatCard
          title="Avg Wait Time"
          value={loading ? '—' : formatWaitTime(stats.avgWaitTime)}
          icon={<Clock />}
          color="#8b5cf6"
        />
      </div>

      {/* Queue Table */}
      <QueueTable />

      {/* Add Walk-In Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setWalkInName('');
          setWalkInPhone('');
        }}
        title="Add Walk-In Patient"
      >
        <form onSubmit={handleAddWalkIn} style={styles.modalForm}>
          <div style={styles.fieldGroup}>
            <label style={styles.label}>Patient Name *</label>
            <Input
              type="text"
              placeholder="Enter patient name"
              value={walkInName}
              onChange={(e) => setWalkInName(e.target.value)}
              autoFocus
            />
          </div>
          <div style={styles.fieldGroup}>
            <label style={styles.label}>Phone Number</label>
            <Input
              type="tel"
              placeholder="(555) 123-4567 (optional)"
              value={walkInPhone}
              onChange={(e) => setWalkInPhone(e.target.value)}
            />
          </div>
          <div style={styles.modalActions}>
            <Button
              variant="ghost"
              type="button"
              onClick={() => {
                setShowModal(false);
                setWalkInName('');
                setWalkInPhone('');
              }}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              type="submit"
              loading={submitting}
              disabled={submitting}
            >
              Add to Queue
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export default Overview;
