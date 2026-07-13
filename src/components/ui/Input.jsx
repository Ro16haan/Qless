/**
 * Input — Form input with label, icon, and error support.
 */
import React from 'react';
import '../../App.css';

export function Input({
  label,
  error,
  icon: Icon,
  type = 'text',
  placeholder,
  value,
  onChange,
  required = false,
  name,
  className = '',
  ...rest
}) {
  const inputClasses = [
    'input',
    Icon ? 'input-with-icon' : '',
    error ? 'input-error' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="input-group">
      {label && (
        <label htmlFor={name}>
          {label}
          {required && <span style={{ color: 'var(--accent-red)', marginLeft: 3 }}>*</span>}
        </label>
      )}
      <div className="input-wrapper">
        {Icon && <Icon className="input-icon" />}
        <input
          id={name}
          name={name}
          type={type}
          className={inputClasses}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          {...rest}
        />
      </div>
      {error && <span className="input-error-message">{error}</span>}
    </div>
  );
}

export default Input;
