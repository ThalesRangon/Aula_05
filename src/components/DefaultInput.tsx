import React, { useState } from 'react';

interface DefaultInputProps {
  type?: string;
  placeholder?: string;
  icon?: React.ReactNode;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

function DefaultInput({ type = 'text', placeholder, icon, value, onChange }: DefaultInputProps) {
  const [focused, setFocused] = useState(false);

  const wrapperStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    height: '3rem',
    border: `0.0625rem solid ${focused ? 'var(--primary-color)' : 'var(--text-muted)'}`,
    borderRadius: '0.5rem',
    backgroundColor: 'var(--bg-dark)',
    padding: '0 0.875rem',
    gap: '0.625rem',
    transition: 'border-color 0.2s ease',
  };

  const iconStyle: React.CSSProperties = {
    fontSize: '1.25rem',
    width: '1.25rem',
    height: '1.25rem',
    color: focused ? 'var(--primary-color)' : 'var(--text-muted)',
    flexShrink: 0,
    transition: 'color 0.2s ease',
  };

  const inputStyle: React.CSSProperties = {
    flex: 1,
    border: 'none',
    outline: 'none',
    backgroundColor: 'transparent',
    color: 'var(--text-main)',
    fontSize: '0.9375rem',
  };

  return (
    <div style={wrapperStyle}>
      {icon && (
        <span style={iconStyle}>
          {icon}
        </span>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={inputStyle}
      />
    </div>
  );
}

export default DefaultInput;
