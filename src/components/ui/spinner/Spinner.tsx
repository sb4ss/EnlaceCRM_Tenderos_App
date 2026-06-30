import React from 'react';

interface SpinnerProps {
  className?: string;
  size?: number;
  color?: string;
  borderColor?: string;
}

export const Spinner: React.FC<SpinnerProps> = ({
  className = '',
  size = 40,
  color = '#ff00f2',
  borderColor = '#5708eb',
}) => {
  const spinnerStyle: React.CSSProperties = {
    width: size,
    height: size,
    border: `5px solid ${borderColor}`,
    borderTop: `5px solid ${color}`,
    borderRadius: '50%',
    display: 'inline-block',
  };

  return (
    <div
      className={`spinner-primitive ${className}`}
      style={spinnerStyle}
      role="status"
      aria-label="Cargando..."
    />
  );
};
