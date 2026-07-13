/**
 * JoinQueue — Patient-facing queue join form.
 *
 * Route: /join
 * Mobile-first, centered form with gradient glow.
 * Submits via QueueContext.joinQueue(), then navigates to /queue/:token.
 */
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Phone, ArrowRight } from 'lucide-react';
import { useQueue } from '../../contexts/QueueContext';
import { useToast } from '../../contexts/ToastContext';
import config from '../../config';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Card from '../ui/Card';

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '24px 16px',
    background: 'var(--bg-secondary)',
    position: 'relative',
    overflow: 'hidden',
    fontFamily: "'Inter', system-ui, sans-serif",
  },
  glowOrb1: {
    position: 'absolute',
    top: '-120px',
    right: '-80px',
    width: '400px',
    height: '400px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(2,132,199,0.05) 0%, transparent 70%)',
    filter: 'blur(60px)',
    pointerEvents: 'none',
  },
  glowOrb2: {
    position: 'absolute',
    bottom: '-100px',
    left: '-60px',
    width: '350px',
    height: '350px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(99,102,241,0.04) 0%, transparent 70%)',
    filter: 'blur(60px)',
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
    width: '48px',
    height: '48px',
    borderRadius: '14px',
    background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-violet))',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '16px',
    boxShadow: 'var(--shadow-sm)',
  },
  logoText: {
    fontSize: '20px',
    fontWeight: '700',
    color: '#ffffff',
    letterSpacing: '-0.5px',
  },
  appName: {
    fontSize: '28px',
    fontWeight: '700',
    color: 'var(--text-primary)',
    margin: '0 0 4px 0',
    letterSpacing: '-0.8px',
  },
  clinicName: {
    fontSize: '14px',
    color: 'var(--text-secondary)',
    margin: 0,
  },
  card: {
    width: '100%',
    maxWidth: '480px',
    position: 'relative',
    zIndex: 1,
  },
  title: {
    fontSize: '20px',
    fontWeight: '600',
    color: 'var(--text-primary)',
    margin: '0 0 4px 0',
    letterSpacing: '-0.3px',
  },
  subtitle: {
    fontSize: '14px',
    color: 'var(--text-tertiary)',
    margin: '0 0 24px 0',
  },
  form: {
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
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  labelIcon: {
    width: '14px',
    height: '14px',
    opacity: 0.7,
  },
  errorText: {
    fontSize: '12px',
    color: 'var(--accent-rose)',
    margin: '4px 0 0 0',
  },
  buttonWrapper: {
    marginTop: '8px',
  },
  footer: {
    marginTop: '24px',
    textAlign: 'center',
    position: 'relative',
    zIndex: 1,
  },
  footerText: {
    fontSize: '12px',
    color: 'var(--text-tertiary)',
    margin: 0,
  },
};

export function JoinQueue() {
  const navigate = useNavigate();
  const { joinQueue } = useQueue();
  const toast = useToast();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  function validate() {
    const errs = {};
    if (!name.trim()) errs.name = 'Name is required';
    if (!phone.trim()) errs.phone = 'Phone number is required';
    else if (phone.replace(/\D/g, '').length < 7) errs.phone = 'Enter a valid phone number';
    return errs;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setLoading(true);
    try {
      const patient = await joinQueue({ name: name.trim(), phone: phone.trim() });
      toast.success(`You're in the queue! Token: ${patient.token}`);
      navigate(`/queue/${patient.token}`);
    } catch (err) {
      toast.error(err.message || 'Failed to join queue. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="patient-container" style={styles.container}>
      {/* Background gradient orbs */}
      <div style={styles.glowOrb1} />
      <div style={styles.glowOrb2} />

      {/* Header */}
      <div style={styles.header}>
        <div style={styles.logoMark}>
          <span style={styles.logoText}>Q</span>
        </div>
        <h1 style={styles.appName}>{config.app.name}</h1>
        <p style={styles.clinicName}>{config.clinic.name}</p>
      </div>

      {/* Form Card */}
      <div style={styles.card}>
        <Card>
          <h2 style={styles.title}>Join the Queue</h2>
          <p style={styles.subtitle}>Enter your details to get your spot in line</p>

          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.fieldGroup}>
              <label style={styles.label}>
                <User style={styles.labelIcon} />
                Full Name
              </label>
              <Input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                }}
                error={errors.name}
              />
            </div>

            <div style={styles.fieldGroup}>
              <label style={styles.label}>
                <Phone style={styles.labelIcon} />
                Phone Number
              </label>
              <Input
                type="tel"
                placeholder="(555) 123-4567"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                }}
                error={errors.phone}
              />
            </div>

            <div style={styles.buttonWrapper}>
              <Button
                type="submit"
                variant="primary"
                loading={loading}
                disabled={loading}
                fullWidth
              >
                Join Queue
                {!loading && <ArrowRight style={{ width: '16px', height: '16px', marginLeft: '8px' }} />}
              </Button>
            </div>
          </form>
        </Card>
      </div>

      {/* Footer */}
      <div style={styles.footer}>
        <p style={styles.footerText}>
          Powered by {config.app.name} · {config.app.tagline}
        </p>
      </div>
    </div>
  );
}

export default JoinQueue;
