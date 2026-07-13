/**
 * StatCard — Dashboard KPI card with icon, value, and optional trend.
 * 
 * Accepts icon as either a lucide-react component ref OR rendered JSX element.
 * Accepts label or title for backward compatibility.
 */
import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

export function StatCard({
  icon: IconProp,
  label,
  title,
  value,
  trend,
  trendUp = true,
  color = 'blue',
}) {
  const displayLabel = label || title || '';

  // Determine icon rendering — support both component refs and JSX elements
  let iconElement = null;
  if (IconProp) {
    if (React.isValidElement(IconProp)) {
      iconElement = IconProp;
    } else if (typeof IconProp === 'function' || typeof IconProp === 'object') {
      const IconComp = IconProp;
      iconElement = <IconComp size={20} />;
    }
  }

  // Color can be a CSS string (#3b82f6) or a named key
  const isHexColor = typeof color === 'string' && color.startsWith('#');
  const iconColor = isHexColor ? color : `var(--accent-${color})`;
  const iconBg = isHexColor ? `${color}18` : `var(--accent-${color}-dim)`;

  return (
    <div className="stat-card">
      {iconElement && (
        <div
          className="stat-card-icon"
          style={{
            background: iconBg,
            color: iconColor,
            width: '40px',
            height: '40px',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          {iconElement}
        </div>
      )}

      <div className="stat-card-content">
        <div className="stat-card-label" style={{
          fontSize: '13px',
          color: 'var(--text-secondary)',
          fontWeight: 500,
          marginBottom: '4px',
        }}>
          {displayLabel}
        </div>
        <div className="stat-card-value" style={{
          fontSize: '24px',
          fontWeight: 700,
          color: 'var(--text-primary)',
          letterSpacing: '-0.02em',
        }}>
          {value}
        </div>

        {trend !== undefined && trend !== null && (
          <span
            className={`stat-card-trend ${
              trendUp ? 'stat-card-trend-up' : 'stat-card-trend-down'
            }`}
            style={{
              fontSize: '12px',
              fontWeight: 500,
              display: 'flex',
              alignItems: 'center',
              gap: '3px',
              marginTop: '4px',
              color: trendUp ? 'var(--accent-emerald)' : 'var(--accent-rose)',
            }}
          >
            {trendUp ? (
              <TrendingUp size={12} />
            ) : (
              <TrendingDown size={12} />
            )}
            {Math.abs(trend)}%
          </span>
        )}
      </div>
    </div>
  );
}

export default StatCard;
