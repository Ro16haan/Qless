/**
 * Button — Primary action component.
 *
 * Variants: primary | secondary | danger | ghost
 * Sizes: sm | md (default) | lg
 * 
 * icon prop accepts either a component ref OR a JSX element.
 */
import React from 'react';

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  icon: IconProp,
  onClick,
  type = 'button',
  className = '',
  fullWidth = false,
  ...rest
}) {
  const classes = [
    'btn',
    variant !== 'ghost' ? `btn-${variant}` : 'btn-ghost',
    size !== 'md' ? `btn-${size}` : '',
    fullWidth ? 'btn-full-width' : '',
    loading ? 'btn-loading' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  // Support both component refs and JSX elements for icon
  let iconElement = null;
  if (IconProp && !loading) {
    if (React.isValidElement(IconProp)) {
      iconElement = IconProp;
    } else if (typeof IconProp === 'function' || typeof IconProp === 'object') {
      const IconComp = IconProp;
      iconElement = <IconComp size={16} />;
    }
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled || loading}
      {...rest}
    >
      {loading && (
        <span
          className="btn-spinner"
          aria-label="Loading"
          style={{
            width: '16px',
            height: '16px',
            border: '2px solid rgba(255,255,255,0.3)',
            borderTopColor: '#fff',
            borderRadius: '50%',
            animation: 'spin 0.6s linear infinite',
            display: 'inline-block',
          }}
        />
      )}
      {iconElement}
      {children}
    </button>
  );
}

export default Button;
