/**
 * Card — Glassmorphism container component.
 *
 * Uses .glass-card base class with optional glow and hover effects.
 */
import React from 'react';
import '../../App.css';

export function Card({
  children,
  className = '',
  glow = false,
  glowColor = 'var(--accent-blue)',
  hover = true,
  padding = '24px',
  onClick,
}) {
  const classes = [
    'glass-card',
    hover ? 'glass-card-hover' : '',
    onClick ? 'glass-card-clickable' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const style = {
    padding,
    ...(glow
      ? { boxShadow: `0 0 24px ${glowColor}33, 0 0 48px ${glowColor}11` }
      : {}),
  };

  return (
    <div className={classes} style={style} onClick={onClick} role={onClick ? 'button' : undefined} tabIndex={onClick ? 0 : undefined}>
      {children}
    </div>
  );
}

export default Card;
