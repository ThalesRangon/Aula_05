import React from 'react';

const cardStyle = {
  maxWidth: '25rem',
  width: '100%',
  padding: '2.5rem',
  borderRadius: '0.75rem',
  backgroundColor: 'var(--bg-card)',
  display: 'flex',
  flexDirection: 'column',
  gap: '1.5rem',
};

const titleStyle = {
  color: 'var(--text-main)',
  fontSize: '1.5rem',
  fontWeight: '700',
  textAlign: 'center',
};

const subtitleStyle = {
  color: 'var(--text-muted)',
  fontSize: '0.875rem',
  textAlign: 'center',
  marginTop: '-1rem',
};

function MainForm({ children }) {
  return (
    <div style={cardStyle}>
      <div>
        <h1 style={titleStyle}>Bem-vindo de volta</h1>
        <p style={subtitleStyle}>Entre com suas credenciais para continuar</p>
      </div>
      {children}
    </div>
  );
}

export default MainForm;
