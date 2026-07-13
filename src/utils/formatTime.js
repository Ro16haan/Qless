/**
 * Time formatting utilities.
 */

/**
 * Format minutes into human-readable string.
 * @param {number} minutes
 * @returns {string} e.g., "12 min", "1h 30min"
 */
export function formatWaitTime(minutes) {
  if (minutes == null || minutes <= 0) return '—';
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}min` : `${h}h`;
}

/**
 * Format ISO timestamp to relative time.
 * @param {string} isoString
 * @returns {string} e.g., "2 min ago", "Just now"
 */
export function formatRelativeTime(isoString) {
  if (!isoString) return '—';
  const diff = Math.floor((Date.now() - new Date(isoString).getTime()) / 1000);
  if (diff < 30) return 'Just now';
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)} min ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

/**
 * Format ISO timestamp to clock time.
 * @param {string} isoString
 * @returns {string} e.g., "2:30 PM"
 */
export function formatClockTime(isoString) {
  if (!isoString) return '—';
  return new Date(isoString).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

/**
 * Calculate minutes elapsed since a timestamp.
 * @param {string} isoString
 * @returns {number}
 */
export function minutesSince(isoString) {
  if (!isoString) return 0;
  return Math.floor((Date.now() - new Date(isoString).getTime()) / 60000);
}
