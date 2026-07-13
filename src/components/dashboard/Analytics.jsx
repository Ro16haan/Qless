/**
 * Analytics — Dashboard analytics page.
 *
 * Route: /dashboard/analytics
 * Fetches analytics data from analyticsService on mount.
 * Renders Recharts charts with dark-themed glassmorphism styling.
 */
import { useState, useEffect } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line, AreaChart, Area,
} from 'recharts';
import { TrendingUp, Users, Clock, Zap, BarChart3, Activity } from 'lucide-react';
import analyticsService from '../../services/analyticsService';
import StatCard from '../ui/StatCard';
import Card from '../ui/Card';
import Skeleton from '../ui/Skeleton';

const styles = {
  page: {
    padding: '32px 24px',
    fontFamily: "'Inter', system-ui, sans-serif",
    minHeight: '100%',
  },
  title: {
    fontSize: '24px',
    fontWeight: '700',
    color: 'var(--text-primary)',
    margin: '0 0 24px 0',
    letterSpacing: '-0.5px',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '16px',
    marginBottom: '28px',
  },
  chartsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(440px, 1fr))',
    gap: '20px',
  },
  chartCard: {
    background: 'var(--bg-primary)',
    border: '1px solid var(--glass-border)',
    borderRadius: '16px',
    padding: '24px',
    boxShadow: 'var(--shadow-sm)',
  },
  chartTitle: {
    fontSize: '15px',
    fontWeight: '600',
    color: 'var(--text-primary)',
    margin: '0 0 4px 0',
  },
  chartSubtitle: {
    fontSize: '12px',
    color: 'var(--text-tertiary)',
    margin: '0 0 20px 0',
  },
  chartWrap: {
    width: '100%',
    height: '260px',
  },
  skeletonCharts: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(440px, 1fr))',
    gap: '20px',
  },
  skeletonCard: {
    background: 'var(--bg-secondary)',
    border: '1px solid var(--glass-border)',
    borderRadius: '16px',
    padding: '24px',
  },

  /* Custom tooltip */
  tooltip: {
    background: 'var(--bg-primary)',
    border: '1px solid var(--glass-border)',
    borderRadius: '10px',
    padding: '12px 16px',
    boxShadow: 'var(--shadow-md)',
  },
  tooltipLabel: {
    fontSize: '12px',
    fontWeight: '600',
    color: 'var(--text-tertiary)',
    margin: '0 0 6px 0',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  tooltipRow: {
    fontSize: '13px',
    color: 'var(--text-secondary)',
    margin: '2px 0',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  tooltipDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    display: 'inline-block',
  },
};

const AXIS_STYLE = {
  fontSize: 11,
  fill: 'var(--text-tertiary)',
  fontFamily: "'Inter', system-ui, sans-serif",
};


function GlassTooltip({ active, payload, label }) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div style={styles.tooltip}>
      <p style={styles.tooltipLabel}>{label}</p>
      {payload.map((entry, i) => (
        <p key={i} style={styles.tooltipRow}>
          <span style={{ ...styles.tooltipDot, background: entry.color }} />
          {entry.name}: <strong style={{ color: 'var(--text-primary)' }}>{entry.value}</strong>
        </p>
      ))}
    </div>
  );
}

export function Analytics() {
  const [overview, setOverview] = useState(null);
  const [dailyStats, setDailyStats] = useState(null);
  const [weeklyTrends, setWeeklyTrends] = useState(null);
  const [peakHours, setPeakHours] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;

    async function fetchAll() {
      try {
        const [ov, daily, weekly, peak] = await Promise.all([
          analyticsService.getOverview(),
          analyticsService.getDailyStats(),
          analyticsService.getWeeklyTrends(),
          analyticsService.getPeakHours(),
        ]);
        if (!mounted) return;
        setOverview(ov);
        setDailyStats(daily);
        setWeeklyTrends(weekly);
        setPeakHours(peak);
        setLoading(false);
      } catch (err) {
        if (!mounted) return;
        setError(err.message);
        setLoading(false);
      }
    }

    fetchAll();
    return () => { mounted = false; };
  }, []);

  function renderSkeletons() {
    return (
      <>
        <div style={styles.statsGrid}>
          {[1, 2, 3, 4].map((i) => (
            <div key={i} style={styles.skeletonCard}>
              <Skeleton width="80px" height="12px" />
              <div style={{ height: '8px' }} />
              <Skeleton width="120px" height="28px" />
            </div>
          ))}
        </div>
        <div style={styles.skeletonCharts}>
          {[1, 2, 3, 4].map((i) => (
            <div key={i} style={styles.skeletonCard}>
              <Skeleton width="140px" height="16px" />
              <div style={{ height: '12px' }} />
              <Skeleton width="100%" height="220px" />
            </div>
          ))}
        </div>
      </>
    );
  }

  if (loading) {
    return (
      <div style={styles.page}>
        <h1 style={styles.title}>Analytics</h1>
        {renderSkeletons()}
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.page}>
        <h1 style={styles.title}>Analytics</h1>
        <Card>
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <p style={{ color: '#ef4444', fontSize: '16px', margin: '0 0 8px 0' }}>
              Failed to load analytics
            </p>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px', margin: 0 }}>
              {error}
            </p>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Analytics</h1>

      {/* Overview Stat Cards */}
      {overview && (
        <div style={styles.statsGrid}>
          <StatCard
            title="Patients Today"
            value={overview.totalPatientsToday}
            icon={<Users />}
            color="#3b82f6"
          />
          <StatCard
            title="Avg Wait Time"
            value={`${overview.avgWaitTime} min`}
            icon={<Clock />}
            color="#8b5cf6"
          />
          <StatCard
            title="Queue Efficiency"
            value={`${overview.queueEfficiency}%`}
            icon={<Zap />}
            color="#10b981"
          />
          <StatCard
            title="Peak Hour"
            value={overview.peakHour}
            icon={<TrendingUp />}
            color="#06b6d4"
          />
        </div>
      )}

      {/* Charts Grid */}
      <div style={styles.chartsGrid}>
        {/* Daily Patients Bar Chart */}
        {dailyStats && (
          <div style={styles.chartCard}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2px' }}>
              <BarChart3 style={{ width: '16px', height: '16px', color: '#3b82f6' }} />
              <h3 style={styles.chartTitle}>Daily Patients</h3>
            </div>
            <p style={styles.chartSubtitle}>Patient count by day of week</p>
            <div style={styles.chartWrap}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dailyStats} barSize={28}>
                  <XAxis dataKey="day" tick={AXIS_STYLE} axisLine={false} tickLine={false} />
                  <YAxis tick={AXIS_STYLE} axisLine={false} tickLine={false} />
                  <Tooltip content={<GlassTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
                  <Bar
                    dataKey="patients"
                    name="Patients"
                    fill="#3b82f6"
                    radius={[6, 6, 0, 0]}
                    fillOpacity={0.85}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Weekly Trends Line Chart */}
        {weeklyTrends && (
          <div style={styles.chartCard}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2px' }}>
              <Activity style={{ width: '16px', height: '16px', color: '#8b5cf6' }} />
              <h3 style={styles.chartTitle}>Weekly Trends</h3>
            </div>
            <p style={styles.chartSubtitle}>Patient volume over 12 weeks</p>
            <div style={styles.chartWrap}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={weeklyTrends}>
                  <XAxis dataKey="week" tick={AXIS_STYLE} axisLine={false} tickLine={false} />
                  <YAxis tick={AXIS_STYLE} axisLine={false} tickLine={false} />
                  <Tooltip content={<GlassTooltip />} />
                  <Line
                    type="monotone"
                    dataKey="patients"
                    name="Patients"
                    stroke="#8b5cf6"
                    strokeWidth={2.5}
                    dot={{ fill: '#8b5cf6', strokeWidth: 0, r: 3 }}
                    activeDot={{ fill: '#8b5cf6', strokeWidth: 0, r: 5 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="efficiency"
                    name="Efficiency %"
                    stroke="#10b981"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Service Time Area Chart */}
        {weeklyTrends && (
          <div style={styles.chartCard}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2px' }}>
              <Clock style={{ width: '16px', height: '16px', color: '#06b6d4' }} />
              <h3 style={styles.chartTitle}>Service Time</h3>
            </div>
            <p style={styles.chartSubtitle}>Average service duration over weeks</p>
            <div style={styles.chartWrap}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weeklyTrends}>
                  <defs>
                    <linearGradient id="serviceTimeGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0ea5e9" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#0ea5e9" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="week" tick={AXIS_STYLE} axisLine={false} tickLine={false} />
                  <YAxis tick={AXIS_STYLE} axisLine={false} tickLine={false} />
                  <Tooltip content={<GlassTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="avgServiceTime"
                    name="Avg Service (min)"
                    stroke="#0ea5e9"
                    strokeWidth={2}
                    fill="url(#serviceTimeGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Peak Hours Grouped Bar Chart */}
        {peakHours && (
          <div style={styles.chartCard}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2px' }}>
              <Zap style={{ width: '16px', height: '16px', color: '#f59e0b' }} />
              <h3 style={styles.chartTitle}>Peak Hours</h3>
            </div>
            <p style={styles.chartSubtitle}>Average patients per hour across weekdays</p>
            <div style={styles.chartWrap}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={peakHours} barGap={2} barSize={14}>
                  <XAxis dataKey="hour" tick={AXIS_STYLE} axisLine={false} tickLine={false} />
                  <YAxis tick={AXIS_STYLE} axisLine={false} tickLine={false} />
                  <Tooltip content={<GlassTooltip />} cursor={{ fill: 'rgba(15,23,42,0.02)' }} />
                  <Bar dataKey="monday" name="Mon" fill="#0284c7" radius={[3, 3, 0, 0]} fillOpacity={0.75} />
                  <Bar dataKey="wednesday" name="Wed" fill="#6366f1" radius={[3, 3, 0, 0]} fillOpacity={0.75} />
                  <Bar dataKey="friday" name="Fri" fill="#0ea5e9" radius={[3, 3, 0, 0]} fillOpacity={0.75} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Analytics;
