import { useState, useEffect, useRef } from 'react';

export default function DemoSection() {
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    setSliderPos(x * 100);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (e.touches[0].clientX - rect.left) / rect.width));
    setSliderPos(x * 100);
  };

  return (
    <section ref={sectionRef} style={{ padding: '80px 24px', position: 'relative', overflow: 'hidden' }}>
      <div style={{
        position: 'absolute',
        top: '50%', left: '50%',
        transform: 'translate(-50%,-50%)',
        width: '600px', height: '400px',
        background: 'radial-gradient(ellipse, rgba(0,255,136,0.04) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{
          textAlign: 'center', marginBottom: '56px',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s ease',
        }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'rgba(0,255,136,0.06)', border: '1px solid rgba(0,255,136,0.15)',
            borderRadius: '100px', padding: '5px 14px', marginBottom: '20px',
          }}>
            <span style={{ fontSize: '11px', color: '#00ff88', fontWeight: 600, letterSpacing: '0.1em' }}>BEFORE / AFTER</span>
          </div>
          <h2 style={{
            fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 800,
            color: '#fff', fontFamily: "'Space Grotesk', sans-serif",
            letterSpacing: '-0.03em', marginBottom: '12px',
          }}>
            See the <span className="gradient-text">Difference</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '17px' }}>
            Drag the slider to compare original and processed result.
          </p>
        </div>

        {/* Comparison slider */}
        <div
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onMouseDown={() => setIsDragging(true)}
          onMouseUp={() => setIsDragging(false)}
          onMouseLeave={() => setIsDragging(false)}
          onTouchMove={handleTouchMove}
          onTouchStart={() => setIsDragging(true)}
          onTouchEnd={() => setIsDragging(false)}
          style={{
            position: 'relative',
            borderRadius: '20px',
            overflow: 'hidden',
            cursor: isDragging ? 'grabbing' : 'grab',
            userSelect: 'none',
            border: '1px solid rgba(0,255,136,0.12)',
            boxShadow: '0 40px 80px rgba(0,0,0,0.6), 0 0 40px rgba(0,255,136,0.06)',
            height: '460px',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s, box-shadow 0.3s ease',
          }}
        >
          {/* BEFORE - Green screen */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(135deg, #001a0a, #003a1a)',
          }}>
            {/* Simulated green screen video */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(160deg, #1a5c28 0%, #22c55e 40%, #16a34a 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <svg viewBox="0 0 800 460" width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
                {/* Green bg gradient */}
                <defs>
                  <radialGradient id="bgGrad" cx="50%" cy="40%" r="70%">
                    <stop offset="0%" stopColor="#28d060"/>
                    <stop offset="100%" stopColor="#15803d"/>
                  </radialGradient>
                  <radialGradient id="shadowGrad" cx="50%" cy="100%" r="40%">
                    <stop offset="0%" stopColor="rgba(0,0,0,0.4)"/>
                    <stop offset="100%" stopColor="rgba(0,0,0,0)"/>
                  </radialGradient>
                </defs>
                <rect width="800" height="460" fill="url(#bgGrad)"/>
                <rect width="800" height="460" fill="url(#shadowGrad)"/>
                {/* Person silhouette */}
                <ellipse cx="400" cy="155" rx="62" ry="70" fill="rgba(20,20,30,0.92)"/>
                <path d="M295 460 Q320 310 370 290 Q400 280 430 290 Q480 310 505 460Z" fill="rgba(20,20,30,0.92)"/>
                {/* Slight green spill on edges */}
                <ellipse cx="400" cy="155" rx="66" ry="74" fill="rgba(34,197,94,0.15)"/>
              </svg>
              <div style={{
                position: 'absolute', top: '14px', left: '14px',
                background: 'rgba(0,0,0,0.7)', borderRadius: '6px',
                padding: '4px 10px', fontSize: '10px', color: '#22c55e',
                fontFamily: 'monospace', fontWeight: 700,
                border: '1px solid rgba(34,197,94,0.3)',
              }}>
                ● ORIGINAL — GREEN SCREEN
              </div>
            </div>
          </div>

          {/* AFTER - Transparent/removed */}
          <div style={{
            position: 'absolute', inset: 0,
            clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
            transition: isDragging ? 'none' : 'clip-path 0.05s',
          }}>
            {/* Checkered transparent BG */}
            <div style={{
              position: 'absolute', inset: 0,
              backgroundImage: 'linear-gradient(45deg, #1a1a1a 25%, transparent 25%), linear-gradient(-45deg, #1a1a1a 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #1a1a1a 75%), linear-gradient(-45deg, transparent 75%, #1a1a1a 75%)',
              backgroundSize: '20px 20px',
              backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px',
              backgroundColor: '#0d0d0d',
            }} />
            <svg viewBox="0 0 800 460" width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
              {/* Clean isolated subject - no green */}
              <ellipse cx="400" cy="155" rx="62" ry="70" fill="rgba(240,240,245,0.92)"/>
              <path d="M295 460 Q320 310 370 290 Q400 280 430 290 Q480 310 505 460Z" fill="rgba(240,240,245,0.92)"/>
              {/* Clean edges glow */}
              <ellipse cx="400" cy="155" rx="63" ry="71" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
            </svg>
            <div style={{
              position: 'absolute', top: '14px', right: '14px',
              background: 'rgba(0,255,136,0.15)', borderRadius: '6px',
              padding: '4px 10px', fontSize: '10px', color: '#00ff88',
              fontFamily: 'monospace', fontWeight: 700,
              border: '1px solid rgba(0,255,136,0.4)',
            }}>
              ✓ PROCESSED — ALPHA CHANNEL
            </div>
          </div>

          {/* Slider line */}
          <div style={{
            position: 'absolute', top: 0, bottom: 0,
            left: `${sliderPos}%`,
            width: '2px',
            background: 'linear-gradient(to bottom, transparent, #00ff88, transparent)',
            transform: 'translateX(-50%)',
            boxShadow: '0 0 16px rgba(0,255,136,0.8), 0 0 4px #00ff88',
            pointerEvents: 'none',
          }} />

          {/* Slider handle */}
          <div style={{
            position: 'absolute', top: '50%',
            left: `${sliderPos}%`,
            transform: 'translate(-50%, -50%)',
            width: '44px', height: '44px', borderRadius: '50%',
            background: '#000',
            border: '2px solid #00ff88',
            boxShadow: '0 0 20px rgba(0,255,136,0.6), 0 0 6px rgba(0,255,136,0.4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: isDragging ? 'grabbing' : 'grab',
            zIndex: 10,
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M8 12H16M5 8l-3 4 3 4M19 8l3 4-3 4" stroke="#00ff88" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          {/* Labels */}
          <div style={{
            position: 'absolute', bottom: '16px', left: '16px',
            fontSize: '12px', color: 'rgba(255,255,255,0.5)',
            background: 'rgba(0,0,0,0.6)', padding: '4px 10px', borderRadius: '6px',
            fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600,
          }}>
            BEFORE
          </div>
          <div style={{
            position: 'absolute', bottom: '16px', right: '16px',
            fontSize: '12px', color: '#00ff88',
            background: 'rgba(0,0,0,0.6)', padding: '4px 10px', borderRadius: '6px',
            fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600,
            border: '1px solid rgba(0,255,136,0.2)',
          }}>
            AFTER
          </div>
        </div>

        {/* Quality indicators */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '16px',
          marginTop: '32px',
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.8s ease 0.4s',
        }}>
          {[
            { label: 'Edge Accuracy', value: 99, color: '#00ff88' },
            { label: 'Spill Removal', value: 97, color: '#00cc6a' },
            { label: 'Detail Preservation', value: 98, color: '#00ff88' },
            { label: 'Alpha Quality', value: 100, color: '#00ff88' },
          ].map(item => (
            <div key={item.label} className="glass" style={{ padding: '18px 20px', borderRadius: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', fontWeight: 500 }}>{item.label}</span>
                <span style={{ fontSize: '14px', fontWeight: 800, color: item.color, fontFamily: 'monospace' }}>{item.value}%</span>
              </div>
              <div style={{ height: '3px', borderRadius: '2px', background: 'rgba(255,255,255,0.06)' }}>
                <div style={{
                  height: '100%', borderRadius: '2px',
                  width: `${item.value}%`,
                  background: `linear-gradient(90deg, ${item.color}, rgba(0,255,136,0.5))`,
                  boxShadow: `0 0 8px ${item.color}`,
                }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
