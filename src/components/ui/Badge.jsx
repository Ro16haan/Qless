/**
 * Badge — Status indicator pill.
 *
 * Accepts either `status` or `variant` prop for backward compatibility.
 * Statuses: waiting | called | in-progress | completed | skipped
 */
import React from 'react';

const STATUS_LABELS = {
  waiting: 'Waiting',
  called: 'Called',
  'in-progress': 'In Progress',
  completed: 'Completed',
  skipped: 'Skipped',
};

export function Badge({ status, variant, children, className = '' }) {
  const resolvedStatus = status || variant || 'waiting';
  const classes = ['badge', `badge-${resolvedStatus}`, className]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={classes}>
      {children || STATUS_LABELS[resolvedStatus] || resolvedStatus}
    </span>
  );
}

export default Badge;
