import React from 'react';
import * as LucideIcons from 'lucide-react';

interface MonitoringCardProps {
  title: string;
  value: string | number;
  unit: string;
  subValue?: string;
  icon: keyof typeof LucideIcons;
  accentColor: string;
}

export const MonitoringCard: React.FC<MonitoringCardProps> = ({ 
  title, value, unit, subValue, icon, accentColor 
}) => {
  const Icon = LucideIcons[icon] as any;
  
  return (
    <div className="glass-card" style={{ borderLeft: `4px solid ${accentColor}` }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)', fontWeight: 600, textTransform: 'uppercase' }}>
          {title}
        </span>
        <Icon size={20} color={accentColor} />
      </div>
      
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 800, margin: 0, fontFamily: 'var(--font-display)' }}>
          {value}
        </h2>
        <span style={{ fontSize: '1rem', color: accentColor, fontWeight: 700, textTransform: 'uppercase' }}>
          {unit}
        </span>
      </div>
      
      {subValue && (
        <div style={{ marginTop: '12px', fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>
          {subValue}
        </div>
      )}
    </div>
  );
};
