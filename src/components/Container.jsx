import React from 'react';

const containerStyle = {
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

function Container({ children }) {
  return <div style={containerStyle}>{children}</div>;
}

export default Container;
