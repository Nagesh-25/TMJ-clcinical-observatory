import React from 'react';

interface StatusBadgeProps {
  label: string;
  color: string;
  isBlinking?: boolean;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ label, color, isBlinking }) => {
  return (
    <div 
      className={`glass-card ${isBlinking ? 'blinking' : ''}`}
      style={{ 
        padding: '12px 20px', 
        border: `1px solid ${color}`,
        background: `rgba(${parseInt(color.slice(1,3), 16)}, ${parseInt(color.slice(3,5), 16)}, ${parseInt(color.slice(5,7), 16)}, 0.05)`,
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        marginTop: '12px'
      }}
    >
      <div style={{ 
        width: '8px', 
        height: '8px', 
        borderRadius: '50%', 
        backgroundColor: color,
        boxShadow: `0 0 10px ${color}`
      }} />
      <span style={{ 
        fontSize: '0.85rem', 
        fontWeight: 700, 
        color: color,
        textTransform: 'uppercase',
        letterSpacing: '0.5px'
      }}>
        {label}
      </span>
    </div>
  );
};
