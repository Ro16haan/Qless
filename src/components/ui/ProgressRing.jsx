/**
 * ProgressRing — SVG circular progress indicator.
 *
 * Renders children in the center (e.g., queue position number).
 * Animated stroke-dashoffset transition.
 */
import React from 'react';
import '../../App.css';

export function ProgressRing({
  progress = 0,
  size = 80,
  strokeWidth = 6,
  color = 'var(--accent-blue)',
  children,
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clampedProgress = Math.min(100, Math.max(0, progress));
  const offset = circumference - (clampedProgress / 100) * circumference;

  return (
    <div
      className="progress-ring"
      style={{ width: size, height: size }}
    >
      <svg
        className="progress-ring-svg"
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
      >
        <circle
          className="progress-ring-bg"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
        />
        <circle
          className="progress-ring-fill"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
          stroke={color}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      {children && (
        <div className="progress-ring-content">{children}</div>
      )}
    </div>
  );
}

export default ProgressRing;
