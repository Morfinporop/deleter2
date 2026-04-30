import { useEffect, useState } from 'react';

export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => setHidden(true), 400);
          return 100;
        }
        return p + Math.random() * 15 + 5;
      });
    }, 80);
    return () => clearInterval(interval);
  }, []);

  if (hidden) return null;

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 9999,
      background: '#000',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      opacity: progress >= 100 ? 0 : 1,
      transition: 'opacity 0.5s ease',
      pointerEvents: progress >= 100 ? 'none' : 'all',
    }}>
      {/* BG grid */}
      <div className="bg-grid" style={{ position: 'absolute', inset: 0, opacity: 0.5 }} />

      {/* Glow orb */}
      <div style={{
        position: 'absolute',
        width: '300px', height: '300px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(0,255,136,0.08) 0%, transparent 70%)',
      }} className="pulse-glow" />

      {/* Logo */}
      <div style={{
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', gap: '24px',
        position: 'relative', zIndex: 1,
      }}>
        {/* Animated icon */}
        <div style={{
          width: '72px', height: '72px', borderRadius: '18px',
          background: 'linear-gradient(135deg, #00ff88, #00cc6a)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 0 40px rgba(0,255,136,0.5), 0 0 80px rgba(0,255,136,0.2)',
        }}>
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
            <path d="M21 7L13 15L9 11L3 17" stroke="#000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M21 7H15M21 7V13" stroke="#000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        <div style={{ textAlign: 'center' }}>
          <div style={{
            fontSize: '28px', fontWeight: 800,
            fontFamily: "'Space Grotesk', sans-serif",
            color: '#fff', letterSpacing: '-0.02em',
          }}>
            Mor<span style={{ color: '#00ff88' }}>Back</span>
          </div>
          <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.15em', marginTop: '4px' }}>
            AI VIDEO PROCESSING
          </div>
        </div>

        {/* Progress bar */}
        <div style={{ width: '200px' }}>
          <div style={{
            height: '2px', borderRadius: '1px',
            background: 'rgba(0,255,136,0.1)',
            overflow: 'hidden',
          }}>
            <div style={{
              height: '100%', borderRadius: '1px',
              background: 'linear-gradient(90deg, #00ff88, #00cc6a)',
              width: `${Math.min(progress, 100)}%`,
              boxShadow: '0 0 8px rgba(0,255,136,0.8)',
              transition: 'width 0.1s ease',
            }} />
          </div>
          <div style={{
            display: 'flex', justifyContent: 'space-between', marginTop: '8px',
            fontSize: '10px', color: 'rgba(255,255,255,0.25)', fontFamily: 'monospace',
          }}>
            <span>INITIALIZING</span>
            <span>{Math.min(Math.round(progress), 100)}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
