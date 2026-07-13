/**
 * EmptyState — Zero-data placeholder with optional CTA.
 * 
 * icon accepts either a component ref OR a JSX element.
 */
import React from 'react';
import { Button } from './Button';

export function EmptyState({
  icon: IconProp,
  title,
  description,
  action,
  onAction,
}) {
  let iconElement = null;
  if (IconProp) {
    if (React.isValidElement(IconProp)) {
      iconElement = React.cloneElement(IconProp, {
        style: { width: '48px', height: '48px', ...(IconProp.props?.style || {}) },
      });
    } else if (typeof IconProp === 'function' || typeof IconProp === 'object') {
      const IconComp = IconProp;
      iconElement = <IconComp size={48} />;
    }
  }

  return (
    <div className="empty-state" style={{
      textAlign: 'center',
      padding: '48px 24px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '12px',
    }}>
      {iconElement && (
        <div style={{ color: 'var(--text-tertiary)', marginBottom: '8px' }}>
          {iconElement}
        </div>
      )}
      {title && (
        <h3 style={{
          fontSize: '16px',
          fontWeight: 600,
          color: 'var(--text-primary)',
          margin: 0,
        }}>
          {title}
        </h3>
      )}
      {description && (
        <p style={{
          fontSize: '14px',
          color: 'var(--text-tertiary)',
          margin: 0,
          maxWidth: '360px',
          lineHeight: 1.6,
        }}>
          {description}
        </p>
      )}
      {action && onAction && (
        <div style={{ marginTop: '8px' }}>
          <Button variant="primary" onClick={onAction}>
            {action}
          </Button>
        </div>
      )}
    </div>
  );
}

export default EmptyState;
