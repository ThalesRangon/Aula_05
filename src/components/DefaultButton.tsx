import React, { useState } from 'react';

interface DefaultButtonProps {
  children: React.ReactNode;
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
}

function DefaultButton({ children, type = 'submit', onClick }: DefaultButtonProps) {
  const [hovered, setHovered] = useState(false);

  const buttonStyle: React.CSSProperties = {
    width: '100%',
    height: '3rem',
    backgroundColor: hovered ? 'var(--secondary-color)' : 'var(--primary-color)',
    border: 'none',
    borderRadius: '0.5rem',
    color: 'var(--text-main)',
    fontWeight: 'bold',
    fontSize: '1rem',
    cursor: 'pointer',
    transition: 'background-color 0.3s ease',
  };

  return (
    <button
      type={type}
      style={buttonStyle}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default DefaultButton;
