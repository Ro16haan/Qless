/**
 * Settings — Dashboard settings page.
 *
 * Route: /dashboard/settings
 * Fetches clinic info and settings from clinicService.
 * Sections: Clinic Info, Queue Settings, Notifications, Appearance.
 */
import { useState, useEffect } from 'react';
import { Building, MapPin, Phone, Mail, Clock, Hash, Bell, Palette, Save } from 'lucide-react';
import clinicService from '../../services/clinicService';
import { useToast } from '../../contexts/ToastContext';
import Input from '../ui/Input';
import Button from '../ui/Button';
import Skeleton from '../ui/Skeleton';

const styles = {
  page: {
    padding: '32px 24px',
    fontFamily: "'Inter', system-ui, sans-serif",
    minHeight: '100%',
    maxWidth: '800px',
  },
  title: {
    fontSize: '24px',
    fontWeight: '700',
    color: 'var(--text-primary)',
    margin: '0 0 28px 0',
    letterSpacing: '-0.5px',
  },
  sections: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  sectionCard: {
    background: 'var(--bg-secondary)',
    border: '1px solid var(--border-color)',
    borderRadius: '16px',
    padding: '24px',
    boxShadow: 'var(--shadow-sm)',
  },
  sectionHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '20px',
    paddingBottom: '16px',
    borderBottom: '1px solid var(--border-color)',
  },
  sectionIcon: {
    width: '20px',
    height: '20px',
    color: '#0284c7',
  },
  sectionTitle: {
    fontSize: '16px',
    fontWeight: '600',
    color: 'var(--text-primary)',
    margin: 0,
  },
  fieldsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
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
    width: '13px',
    height: '13px',
    opacity: 0.7,
  },
  saveWrapper: {
    display: 'flex',
    justifyContent: 'flex-end',
    marginTop: '16px',
    paddingTop: '16px',
    borderTop: '1px solid var(--border-color)',
  },

  /* Toggle switch */
  toggleRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '12px 0',
    borderBottom: '1px solid var(--border-color)',
  },
  toggleLabel: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  toggleName: {
    fontSize: '14px',
    fontWeight: '500',
    color: 'var(--text-primary)',
  },
  toggleDesc: {
    fontSize: '12px',
    color: 'var(--text-tertiary)',
  },
  toggleSwitch: {
    width: '44px',
    height: '24px',
    borderRadius: '12px',
    border: 'none',
    cursor: 'pointer',
    position: 'relative',
    transition: 'background 200ms ease',
    flexShrink: 0,
  },
  toggleKnob: {
    width: '18px',
    height: '18px',
    borderRadius: '50%',
    background: '#ffffff',
    position: 'absolute',
    top: '3px',
    transition: 'left 200ms ease',
    boxShadow: '0 1px 3px rgba(0,0,0,0.15)',
  },

  /* Color picker */
  colorPickerRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  colorSwatch: {
    width: '40px',
    height: '40px',
    borderRadius: '10px',
    border: '2px solid var(--border-color)',
    cursor: 'pointer',
    padding: 0,
  },
  colorInput: {
    opacity: 0,
    position: 'absolute',
    width: '40px',
    height: '40px',
    cursor: 'pointer',
  },
  colorWrapper: {
    position: 'relative',
    width: '40px',
    height: '40px',
  },
  colorHex: {
    fontSize: '14px',
    color: 'var(--text-secondary)',
    fontFamily: "'Inter', monospace",
  },

  /* Skeleton */
  skeletonSection: {
    background: 'var(--bg-secondary)',
    border: '1px solid var(--border-color)',
    borderRadius: '16px',
    padding: '24px',
  },
};

function Toggle({ checked, onChange, label, description }) {
  return (
    <div style={styles.toggleRow}>
      <div style={styles.toggleLabel}>
        <span style={styles.toggleName}>{label}</span>
        {description && <span style={styles.toggleDesc}>{description}</span>}
      </div>
      <button
        type="button"
        onClick={() => onChange(!checked)}
        style={{
          ...styles.toggleSwitch,
          background: checked ? 'var(--accent-blue)' : 'rgba(0,0,0,0.08)',
        }}
        aria-label={`Toggle ${label}`}
        role="switch"
        aria-checked={checked}
      >
        <div
          style={{
            ...styles.toggleKnob,
            left: checked ? '23px' : '3px',
          }}
        />
      </button>
    </div>
  );
}

export function Settings() {
  const toast = useToast();

  const [clinic, setClinic] = useState(null);
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [savingClinic, setSavingClinic] = useState(false);
  const [savingSettings, setSavingSettings] = useState(false);
  const [savingNotif, setSavingNotif] = useState(false);
  const [savingAppearance, setSavingAppearance] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function fetchData() {
      try {
        const [clinicInfo, settingsData] = await Promise.all([
          clinicService.getClinicInfo(),
          clinicService.getSettings(),
        ]);
        if (!mounted) return;
        setClinic(clinicInfo);
        setSettings(settingsData);
        setLoading(false);
      } catch {
        if (!mounted) return;
        toast.error('Failed to load settings');
        setLoading(false);
      }
    }

    fetchData();
    return () => { mounted = false; };
  }, [toast]);

  function updateClinic(field, value) {
    setClinic((prev) => ({ ...prev, [field]: value }));
  }

  function updateSettings(field, value) {
    setSettings((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSaveClinic() {
    setSavingClinic(true);
    try {
      await clinicService.updateClinicInfo(clinic);
      toast.success('Clinic information saved');
    } catch (err) {
      toast.error(err.message || 'Failed to save clinic info');
    } finally {
      setSavingClinic(false);
    }
  }

  async function handleSaveSettings() {
    setSavingSettings(true);
    try {
      await clinicService.updateSettings({
        maxQueueCapacity: settings.maxQueueCapacity,
        tokenPrefix: settings.tokenPrefix,
        notifyBeforePosition: settings.notifyBeforePosition,
        autoCompleteTimeout: settings.autoCompleteTimeout,
      });
      toast.success('Queue settings saved');
    } catch (err) {
      toast.error(err.message || 'Failed to save settings');
    } finally {
      setSavingSettings(false);
    }
  }

  async function handleSaveNotifications() {
    setSavingNotif(true);
    try {
      await clinicService.updateSettings({
        enableSmsNotifications: settings.enableSmsNotifications,
        enableEmailNotifications: settings.enableEmailNotifications,
      });
      toast.success('Notification settings saved');
    } catch (err) {
      toast.error(err.message || 'Failed to save notification settings');
    } finally {
      setSavingNotif(false);
    }
  }

  async function handleSaveAppearance() {
    setSavingAppearance(true);
    try {
      await clinicService.updateSettings({
        brandColor: settings.brandColor,
      });
      toast.success('Appearance settings saved');
    } catch (err) {
      toast.error(err.message || 'Failed to save appearance');
    } finally {
      setSavingAppearance(false);
    }
  }

  if (loading) {
    return (
      <div style={styles.page}>
        <h1 style={styles.title}>Settings</h1>
        <div style={styles.sections}>
          {[1, 2, 3, 4].map((i) => (
            <div key={i} style={styles.skeletonSection}>
              <Skeleton width="140px" height="18px" />
              <div style={{ height: '16px' }} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <Skeleton width="100%" height="40px" />
                <Skeleton width="100%" height="40px" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Settings</h1>

      <div style={styles.sections}>
        {/* ── Clinic Information ────────────────────────────── */}
        <div style={styles.sectionCard}>
          <div style={styles.sectionHeader}>
            <Building style={{ ...styles.sectionIcon, color: '#3b82f6' }} />
            <h2 style={styles.sectionTitle}>Clinic Information</h2>
          </div>
          <div style={styles.fieldsGrid}>
            <div style={styles.fieldGroup}>
              <label style={styles.label}>
                <Building style={styles.labelIcon} />
                Clinic Name
              </label>
              <Input
                type="text"
                value={clinic?.name || ''}
                onChange={(e) => updateClinic('name', e.target.value)}
              />
            </div>
            <div style={styles.fieldGroup}>
              <label style={styles.label}>
                <MapPin style={styles.labelIcon} />
                Address
              </label>
              <Input
                type="text"
                value={clinic?.address || ''}
                onChange={(e) => updateClinic('address', e.target.value)}
              />
            </div>
            <div style={styles.fieldGroup}>
              <label style={styles.label}>
                <Phone style={styles.labelIcon} />
                Phone
              </label>
              <Input
                type="tel"
                value={clinic?.phone || ''}
                onChange={(e) => updateClinic('phone', e.target.value)}
              />
            </div>
            <div style={styles.fieldGroup}>
              <label style={styles.label}>
                <Mail style={styles.labelIcon} />
                Email
              </label>
              <Input
                type="email"
                value={clinic?.email || ''}
                onChange={(e) => updateClinic('email', e.target.value)}
              />
            </div>
            <div style={styles.fieldGroup}>
              <label style={styles.label}>
                <Clock style={styles.labelIcon} />
                Avg Service Time (min)
              </label>
              <Input
                type="number"
                value={clinic?.avgServiceTime || ''}
                onChange={(e) => updateClinic('avgServiceTime', parseInt(e.target.value, 10) || 0)}
              />
            </div>
            <div style={styles.fieldGroup}>
              <label style={styles.label}>
                <Clock style={styles.labelIcon} />
                Operating Hours
              </label>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <Input
                  type="time"
                  value={clinic?.operatingHours?.open || ''}
                  onChange={(e) =>
                    updateClinic('operatingHours', {
                      ...clinic.operatingHours,
                      open: e.target.value,
                    })
                  }
                />
                <span style={{ color: 'var(--text-tertiary)', fontSize: '13px' }}>to</span>
                <Input
                  type="time"
                  value={clinic?.operatingHours?.close || ''}
                  onChange={(e) =>
                    updateClinic('operatingHours', {
                      ...clinic.operatingHours,
                      close: e.target.value,
                    })
                  }
                />
              </div>
            </div>
          </div>
          <div style={styles.saveWrapper}>
            <Button
              variant="primary"
              onClick={handleSaveClinic}
              loading={savingClinic}
              disabled={savingClinic}
              icon={<Save style={{ width: '15px', height: '15px' }} />}
            >
              Save Changes
            </Button>
          </div>
        </div>

        {/* ── Queue Settings ───────────────────────────────── */}
        <div style={styles.sectionCard}>
          <div style={styles.sectionHeader}>
            <Hash style={{ ...styles.sectionIcon, color: '#8b5cf6' }} />
            <h2 style={styles.sectionTitle}>Queue Settings</h2>
          </div>
          <div style={styles.fieldsGrid}>
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Max Queue Capacity</label>
              <Input
                type="number"
                value={settings?.maxQueueCapacity || ''}
                onChange={(e) => updateSettings('maxQueueCapacity', parseInt(e.target.value, 10) || 0)}
              />
            </div>
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Token Prefix</label>
              <Input
                type="text"
                value={settings?.tokenPrefix || ''}
                onChange={(e) => updateSettings('tokenPrefix', e.target.value)}
              />
            </div>
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Notify Before Position</label>
              <Input
                type="number"
                value={settings?.notifyBeforePosition || ''}
                onChange={(e) => updateSettings('notifyBeforePosition', parseInt(e.target.value, 10) || 0)}
              />
            </div>
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Auto-Complete Timeout (min)</label>
              <Input
                type="number"
                value={settings?.autoCompleteTimeout || ''}
                onChange={(e) => updateSettings('autoCompleteTimeout', parseInt(e.target.value, 10) || 0)}
              />
            </div>
          </div>
          <div style={styles.saveWrapper}>
            <Button
              variant="primary"
              onClick={handleSaveSettings}
              loading={savingSettings}
              disabled={savingSettings}
              icon={<Save style={{ width: '15px', height: '15px' }} />}
            >
              Save Changes
            </Button>
          </div>
        </div>

        {/* ── Notification Settings ────────────────────────── */}
        <div style={styles.sectionCard}>
          <div style={styles.sectionHeader}>
            <Bell style={{ ...styles.sectionIcon, color: '#06b6d4' }} />
            <h2 style={styles.sectionTitle}>Notification Settings</h2>
          </div>
          <Toggle
            checked={settings?.enableSmsNotifications ?? false}
            onChange={(val) => updateSettings('enableSmsNotifications', val)}
            label="SMS Notifications"
            description="Send SMS alerts when patient is about to be called"
          />
          <Toggle
            checked={settings?.enableEmailNotifications ?? false}
            onChange={(val) => updateSettings('enableEmailNotifications', val)}
            label="Email Notifications"
            description="Send email confirmations when joining queue"
          />
          <div style={styles.saveWrapper}>
            <Button
              variant="primary"
              onClick={handleSaveNotifications}
              loading={savingNotif}
              disabled={savingNotif}
              icon={<Save style={{ width: '15px', height: '15px' }} />}
            >
              Save Changes
            </Button>
          </div>
        </div>

        {/* ── Appearance ───────────────────────────────────── */}
        <div style={styles.sectionCard}>
          <div style={styles.sectionHeader}>
            <Palette style={{ ...styles.sectionIcon, color: '#f59e0b' }} />
            <h2 style={styles.sectionTitle}>Appearance</h2>
          </div>
          <div style={styles.fieldGroup}>
            <label style={styles.label}>Brand Color</label>
            <div style={styles.colorPickerRow}>
              <div style={styles.colorWrapper}>
                <input
                  type="color"
                  value={settings?.brandColor || '#3b82f6'}
                  onChange={(e) => updateSettings('brandColor', e.target.value)}
                  style={{
                    ...styles.colorSwatch,
                    backgroundColor: settings?.brandColor || '#3b82f6',
                  }}
                  title="Pick a brand color"
                />
              </div>
              <span style={styles.colorHex}>{settings?.brandColor || '#3b82f6'}</span>
            </div>
          </div>
          <div style={styles.saveWrapper}>
            <Button
              variant="primary"
              onClick={handleSaveAppearance}
              loading={savingAppearance}
              disabled={savingAppearance}
              icon={<Save style={{ width: '15px', height: '15px' }} />}
            >
              Save Changes
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;
