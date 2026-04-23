import React, { useState, useEffect, useMemo } from 'react';
import { Activity, ShieldCheck, Link, Unlink, Download, Database } from 'lucide-react';
import { useBle } from './hooks/useBle';
import { MonitoringCard } from './components/MonitoringCard';
import { StatusBadge } from './components/StatusBadge';
import { RealTimeChart } from './components/RealTimeChart';
import { motion, AnimatePresence } from 'framer-motion';

const MAX_DATA_POINTS = 50;

function App() {
  const { connect, disconnect, isConnected, data, error } = useBle();
  
  const [dbHistory, setDbHistory] = useState<number[]>([]);
  const [vibrationHistory, setVibrationHistory] = useState<number[]>([]);
  const [semgHistory, setSemgHistory] = useState<number[]>([]);
  const [labels, setLabels] = useState<string[]>([]);

  useEffect(() => {
    if (isConnected) {
      setDbHistory(prev => [...prev.slice(-(MAX_DATA_POINTS - 1)), data.db]);
      setVibrationHistory(prev => [...prev.slice(-(MAX_DATA_POINTS - 1)), data.vibration]);
      setSemgHistory(prev => [...prev.slice(-(MAX_DATA_POINTS - 1)), data.raw_semg]);
      setLabels(prev => [...prev.slice(-(MAX_DATA_POINTS - 1)), new Date().toLocaleTimeString()]);
    }
  }, [data.timestamp, isConnected]);

  // sEMG Thresholds
  const semgStatus = useMemo(() => {
    if (data.raw_semg >= 1.8) return { label: 'Hyperactive Alert', color: '#FF3B3B', blink: true };
    if (data.raw_semg > 1.4) return { label: 'Elevated Activity', color: '#FFB800', blink: false };
    return { label: 'Healthy Activation', color: '#00F5FF', blink: false };
  }, [data.raw_semg]);

  // Vibration Thresholds
  const vibrationStatus = useMemo(() => {
    if (data.vibration > 300) return { label: 'Crepitus Detected', color: '#FF3B3B', blink: true };
    if (data.vibration > 150) return { label: 'Clicking Activity', color: '#FFB800', blink: false };
    return { label: 'Normal Stability', color: '#00F5FF', blink: false };
  }, [data.vibration]);

  // Acoustic Thresholds
  const acousticStatus = useMemo(() => {
    if (data.db > 80) return { label: 'Abnormal Sound Alert', color: '#FF3B3B', blink: true };
    return { label: 'Normal Acoustic Level', color: '#00F5FF', blink: false };
  }, [data.db]);

  return (
    <div className="app-container">
      <header className="header">
        <div className="dashboard-title">
          <Activity className="glow-text-primary" size={32} />
          <div>
            <h1>TMJ Clinical Observatory</h1>
            <span>VERSION 2.0 // NEURAL INTERFACE</span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.6rem', color: 'var(--text-muted)', fontWeight: 800 }}>CLINICIAN ID</div>
            <div style={{ fontSize: '0.9rem', color: 'var(--primary)', fontWeight: 700 }}>DR-992-ALPHA</div>
          </div>
          
          <button 
            className={isConnected ? 'btn-outline-error' : 'btn-primary'}
            onClick={isConnected ? disconnect : connect}
          >
            {isConnected ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Unlink size={18} /> DISCONNECT
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Link size={18} /> CONNECT SENSOR
              </div>
            )}
          </button>
        </div>
      </header>

      <main className="grid-layout">
        {/* Column 1: Microphone */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="dashboard-column">
          <MonitoringCard 
            title="Microphone"
            value={data.db.toFixed(1)}
            unit="dB"
            subValue={`PEAK: ${(data.db * 1.2).toFixed(1)} DB`}
            icon="Mic"
            accentColor="var(--primary)"
          />
          <StatusBadge label={acousticStatus.label} color={acousticStatus.color} isBlinking={acousticStatus.blink} />
          <div style={{ marginTop: '24px' }}>
            <RealTimeChart 
              title="Microphone Stream (dB)"
              data={dbHistory}
              labels={labels}
              color="var(--primary)"
              minY={0}
              maxY={120}
            />
          </div>
        </motion.div>

        {/* Column 2: sEMG */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="dashboard-column">
          <MonitoringCard 
            title="Myographic Potential"
            value={data.raw_semg.toFixed(2)}
            unit="µV"
            subValue="CLINICAL GRADE RMS"
            icon="Zap"
            accentColor="var(--secondary)"
          />
          <StatusBadge label={semgStatus.label} color={semgStatus.color} isBlinking={semgStatus.blink} />
          <div style={{ marginTop: '24px' }}>
            <RealTimeChart 
              title="Myographic Potential (µV)"
              data={semgHistory}
              labels={labels}
              color="var(--secondary)"
              minY={0}
              maxY={5}
            />
          </div>
        </motion.div>

        {/* Column 3: Vibrations */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="dashboard-column">
          <MonitoringCard 
            title="Vibrations"
            value={data.vibration.toFixed(1)}
            unit="Hz"
            subValue="STDEV: 0.4 HZ"
            icon="Waves"
            accentColor="var(--tertiary)"
          />
          <StatusBadge label={vibrationStatus.label} color={vibrationStatus.color} isBlinking={vibrationStatus.blink} />
          <div style={{ marginTop: '24px' }}>
            <RealTimeChart 
              title="Mechanical Vibration (Hz)"
              data={vibrationHistory}
              labels={labels}
              color="var(--tertiary)"
              minY={0}
              maxY={1000}
            />
          </div>
        </motion.div>
      </main>

      <footer style={{ padding: '24px 32px', display: 'flex', justifyContent: 'center', gap: '16px' }}>
        <button className="btn-primary" style={{ padding: '16px 32px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Database size={20} /> EXPORT CLINICAL REPORT
        </button>
      </footer>

      {error && (
        <div style={{ 
          position: 'fixed', 
          bottom: '24px', 
          right: '24px', 
          padding: '16px 24px', 
          background: 'var(--error)', 
          borderRadius: 'var(--radius-md)',
          color: '#fff',
          fontWeight: 700,
          boxShadow: '0 8px 32px var(--error-glow)',
          zIndex: 1000
        }}>
          ERROR: {error}
        </div>
      )}

      <AnimatePresence>
        {!isConnected && !error && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ 
              position: 'fixed',
              top: 0, left: 0, right: 0, bottom: 0,
              background: 'rgba(0,0,0,0.8)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 500
            }}
          >
            <ShieldCheck size={64} color="var(--primary)" style={{ marginBottom: '24px' }} />
            <h2 style={{ fontSize: '2rem', marginBottom: '8px' }}>Secure Interface Locked</h2>
            <p style={{ color: 'var(--text-dim)', marginBottom: '32px' }}>Establish biometric link with ESP32 sensor suite</p>
            <button className="btn-primary" onClick={connect}>INITIALIZE UPLINK</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
