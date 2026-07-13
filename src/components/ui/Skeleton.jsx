/**
 * Skeleton — Loading placeholder component.
 *
 * Variants: text | circle | card | rect
 * count prop renders multiple skeleton lines.
 */
import React from 'react';
import '../../App.css';

export function Skeleton({
  variant = 'text',
  width,
  height,
  className = '',
  count = 1,
}) {
  const classes = ['skeleton', `skeleton-${variant}`, className]
    .filter(Boolean)
    .join(' ');

  const style = {
    ...(width ? { width } : {}),
    ...(height ? { height } : {}),
  };

  if (count > 1) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {Array.from({ length: count }, (_, i) => (
          <div
            key={i}
            className={classes}
            style={{
              ...style,
              ...(variant === 'text' && i === count - 1
                ? { width: '70%' }
                : {}),
            }}
          />
        ))}
      </div>
    );
  }

  return <div className={classes} style={style} />;
}

export default Skeleton;
