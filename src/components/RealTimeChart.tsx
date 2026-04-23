import React, { useMemo } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface RealTimeChartProps {
  title: string;
  data: number[];
  labels: string[];
  color: string;
  minY?: number;
  maxY?: number;
}

export const RealTimeChart: React.FC<RealTimeChartProps> = ({ 
  title, data, labels, color, minY, maxY 
}) => {
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 0 // Faster updates
    },
    scales: {
      y: {
        beginAtZero: true,
        min: minY,
        max: maxY,
        grid: {
          color: 'rgba(255, 255, 255, 0.05)',
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.4)',
          font: {
            size: 10
          }
        }
      },
      x: {
        display: false,
        grid: {
          display: false
        }
      }
    },
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        enabled: true,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleFont: { size: 12 },
        bodyFont: { size: 12 },
        padding: 10,
        cornerRadius: 8
      }
    }
  };

  const chartData = {
    labels,
    datasets: [
      {
        label: title,
        data,
        borderColor: color,
        backgroundColor: `${color}20`,
        borderWidth: 2,
        pointRadius: 0,
        tension: 0.4,
        fill: true,
      }
    ]
  };

  return (
    <div className="glass-card" style={{ height: '350px', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h3 style={{ fontSize: '0.9rem', color: 'var(--text-dim)', fontWeight: 600, textTransform: 'uppercase' }}>
          {title}
        </h3>
        <div style={{ fontSize: '0.7rem', color, fontWeight: 800 }}>LIVE STREAM</div>
      </div>
      <div style={{ flex: 1, position: 'relative' }}>
        <Line options={chartOptions} data={chartData} />
      </div>
    </div>
  );
};
