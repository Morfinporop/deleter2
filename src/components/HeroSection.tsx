import { useEffect, useState } from 'react';

const FloatingCard = ({
  style,
  children,
  delay = 0,
}: {
  style: React.CSSProperties;
  children: React.ReactNode;
  delay?: number;
}) => (
  <div
    style={{
      position: 'absolute',
      borderRadius: '16px',
      background: 'rgba(0,0,0,0.6)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      border: '1px solid rgba(0,255,136,0.12)',
      boxShadow: '0 8px 40px rgba(0,0,0,0.6), 0 0 20px rgba(0,255,136,0.05)',
      animation: `float ${3.5 + delay}s ease-in-out infinite`,
      animationDelay: `${delay}s`,
      overflow: 'hidden',
      ...style,
    }}
  >
    {children}
  </div>
);

const GreenScreenCard = () => (
  <FloatingCard style={{ width: '220px', right: '5%', top: '18%' }} delay={0}>
    <div style={{ padding: '12px 14px 0' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ff5f57' }} />
        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ffbd2e' }} />
        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#28c840' }} />
        <span style={{ marginLeft: '6px', fontSize: '10px', color: 'rgba(255,255,255,0.4)', fontFamily: 'monospace' }}>green_screen.mp4</span>
      </div>
    </div>
    <div style={{ position: 'relative', height: '120px', background: '#1a8a2e', overflow: 'hidden' }}>
      {/* Simulated person silhouette on green screen */}
      <svg width="100%" height="100%" viewBox="0 0 220 120">
        <rect width="220" height="120" fill="#22c55e" opacity="0.7"/>
        {/* Person silhouette */}
        <ellipse cx="110" cy="40" rx="20" ry="22" fill="rgba(0,0,0,0.7)"/>
        <path d="M80 120 Q90 85 110 82 Q130 85 140 120Z" fill="rgba(0,0,0,0.7)"/>
        {/* Scan line animation */}
        <rect x="0" y="0" width="220" height="2" fill="rgba(0,255,136,0.4)" opacity="0.5">
          <animateTransform attributeName="transform" type="translate" values="0,0;0,120" dur="2s" repeatCount="indefinite"/>
        </rect>
      </svg>
      <div style={{
        position: 'absolute', bottom: '8px', left: '8px',
        background: 'rgba(0,0,0,0.7)', borderRadius: '4px',
        padding: '3px 8px', fontSize: '9px', color: '#22c55e',
        fontFamily: 'monospace',
      }}>● CHROMA KEY</div>
    </div>
    <div style={{ padding: '10px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)' }}>Processing...</span>
      <div style={{ display: 'flex', gap: '3px', alignItems: 'center' }}>
        {[1,2,3,4,5].map(i => (
          <div key={i} style={{
            width: '3px', height: `${8 + i * 3}px`, borderRadius: '2px',
            background: '#00ff88', opacity: 0.4 + i * 0.12,
            animation: `waveBar 1.2s ease-in-out infinite`,
            animationDelay: `${i * 0.1}s`,
          }} />
        ))}
      </div>
    </div>
  </FloatingCard>
);

const ResultCard = () => (
  <FloatingCard style={{ width: '200px', right: '8%', bottom: '22%' }} delay={1.2}>
    <div style={{ padding: '12px 14px 0' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
          <path d="M20 6L9 17L4 12" stroke="#00ff88" strokeWidth="2.5" strokeLinecap="round"/>
        </svg>
        <span style={{ fontSize: '10px', color: '#00ff88', fontFamily: 'monospace' }}>output_no_bg.webm</span>
      </div>
    </div>
    {/* Checkered transparent preview */}
    <div style={{
      height: '100px', margin: '0 14px',
      backgroundImage: 'linear-gradient(45deg, #1a1a1a 25%, transparent 25%), linear-gradient(-45deg, #1a1a1a 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #1a1a1a 75%), linear-gradient(-45deg, transparent 75%, #1a1a1a 75%)',
      backgroundSize: '10px 10px',
      backgroundPosition: '0 0, 0 5px, 5px -5px, -5px 0px',
      backgroundColor: '#0d0d0d',
      borderRadius: '8px',
      overflow: 'hidden',
      position: 'relative',
    }}>
      <svg width="100%" height="100%" viewBox="0 0 172 100">
        <ellipse cx="86" cy="35" rx="18" ry="20" fill="rgba(255,255,255,0.85)"/>
        <path d="M60 100 Q70 72 86 70 Q102 72 112 100Z" fill="rgba(255,255,255,0.85)"/>
      </svg>
      <div style={{
        position: 'absolute', top: '6px', right: '6px',
        background: 'rgba(0,255,136,0.15)', borderRadius: '4px',
        padding: '2px 6px', fontSize: '8px', color: '#00ff88', border: '1px solid rgba(0,255,136,0.3)',
      }}>ALPHA</div>
    </div>
    <div style={{ padding: '10px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <span style={{ fontSize: '10px', color: '#00ff88', fontWeight: 600 }}>✓ Ready to download</span>
    </div>
  </FloatingCard>
);

const StatsCard = () => (
  <FloatingCard style={{ width: '170px', left: '4%', top: '28%' }} delay={0.6}>
    <div style={{ padding: '14px' }}>
      <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', marginBottom: '12px', fontFamily: 'monospace' }}>PROCESSING STATS</div>
      {[
        { label: 'Edge Quality', value: '98%', color: '#00ff88' },
        { label: 'Spill Removed', value: '96%', color: '#00cc6a' },
        { label: 'Alpha Accuracy', value: '99%', color: '#00ff88' },
      ].map((stat) => (
        <div key={stat.label} style={{ marginBottom: '10px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
            <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.5)' }}>{stat.label}</span>
            <span style={{ fontSize: '10px', color: stat.color, fontWeight: 700 }}>{stat.value}</span>
          </div>
          <div style={{ height: '3px', borderRadius: '2px', background: 'rgba(255,255,255,0.08)' }}>
            <div style={{
              height: '100%', borderRadius: '2px',
              background: `linear-gradient(90deg, ${stat.color}, rgba(0,255,136,0.5))`,
              width: stat.value,
              boxShadow: `0 0 6px ${stat.color}`,
            }} />
          </div>
        </div>
      ))}
    </div>
  </FloatingCard>
);

const AICard = () => (
  <FloatingCard style={{ width: '180px', left: '6%', bottom: '20%' }} delay={1.8}>
    <div style={{ padding: '14px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
        <div style={{
          width: '28px', height: '28px', borderRadius: '8px',
          background: 'linear-gradient(135deg, rgba(0,255,136,0.2), rgba(0,204,106,0.1))',
          border: '1px solid rgba(0,255,136,0.3)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="3" fill="#00ff88"/>
            <path d="M12 2v4M12 18v4M2 12h4M18 12h4" stroke="#00ff88" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </div>
        <div>
          <div style={{ fontSize: '11px', fontWeight: 700, color: '#fff' }}>AI Mode</div>
          <div style={{ fontSize: '9px', color: 'rgba(255,255,255,0.4)' }}>Any background</div>
        </div>
      </div>
      <div style={{
        background: 'rgba(0,255,136,0.06)', borderRadius: '8px',
        padding: '8px 10px', border: '1px solid rgba(0,255,136,0.1)',
      }}>
        <div style={{ fontSize: '9px', color: 'rgba(255,255,255,0.4)', marginBottom: '6px' }}>Confidence</div>
        <div style={{ display: 'flex', gap: '4px' }}>
          {Array.from({ length: 10 }, (_, i) => (
            <div key={i} style={{
              flex: 1, height: '20px', borderRadius: '2px',
              background: i < 9 ? '#00ff88' : 'rgba(0,255,136,0.15)',
              opacity: 0.3 + i * 0.08,
            }} />
          ))}
        </div>
      </div>
    </div>
  </FloatingCard>
);

export default function HeroSection() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
  }, []);

  return (
    <section
      style={{
        minHeight: '100vh',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        paddingTop: '70px',
      }}
    >
      {/* Hero background image */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'url(/images/hero-bg.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        opacity: 0.12,
        filter: 'blur(2px)',
      }} />

      {/* Background grid */}
      <div className="bg-grid" style={{ position: 'absolute', inset: 0, opacity: 1 }} />

      {/* Radial green glow */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -60%)',
        width: '700px', height: '700px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(0,255,136,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Corner glow */}
      <div style={{
        position: 'absolute', top: 0, right: 0,
        width: '400px', height: '400px',
        background: 'radial-gradient(circle at top right, rgba(0,255,136,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: 0, left: 0,
        width: '400px', height: '400px',
        background: 'radial-gradient(circle at bottom left, rgba(0,204,106,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Floating cards - desktop only */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} className="hero-cards">
        <GreenScreenCard />
        <ResultCard />
        <StatsCard />
        <AICard />
      </div>

      {/* Main content */}
      <div style={{
        textAlign: 'center',
        maxWidth: '800px',
        padding: '0 24px',
        position: 'relative',
        zIndex: 10,
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(30px)',
        transition: 'all 1s cubic-bezier(0.23, 1, 0.32, 1)',
      }}>
        {/* Badge */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          background: 'rgba(0,255,136,0.08)',
          border: '1px solid rgba(0,255,136,0.2)',
          borderRadius: '100px',
          padding: '6px 16px',
          marginBottom: '32px',
        }}>
          <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#00ff88', boxShadow: '0 0 8px #00ff88' }} className="pulse-glow" />
          <span style={{ fontSize: '12px', color: '#00ff88', fontWeight: 600, letterSpacing: '0.08em', fontFamily: "'Space Grotesk', sans-serif" }}>
            AI-POWERED VIDEO PROCESSING
          </span>
        </div>

        {/* Main heading */}
        <h1 style={{
          fontSize: 'clamp(40px, 7vw, 80px)',
          fontWeight: 900,
          lineHeight: 1.05,
          letterSpacing: '-0.03em',
          marginBottom: '24px',
          fontFamily: "'Space Grotesk', sans-serif",
        }}>
          <span style={{ color: '#ffffff' }}>Remove Any</span>
          <br />
          <span className="gradient-text" style={{ display: 'inline-block' }}>Video Background</span>
          <br />
          <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.7em', fontWeight: 400 }}>with Perfect Precision</span>
        </h1>

        {/* Subheading */}
        <p style={{
          fontSize: 'clamp(16px, 2vw, 20px)',
          color: 'rgba(255,255,255,0.5)',
          lineHeight: 1.7,
          marginBottom: '48px',
          maxWidth: '600px',
          margin: '0 auto 48px',
        }}>
          AI-powered background removal for videos and images. Advanced machine learning models automatically detect and remove backgrounds with professional quality. No green screen required.
        </p>

        {/* CTA Buttons */}
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '64px' }}>
          <a href="#tool" className="btn-primary" style={{ textDecoration: 'none', fontSize: '16px', padding: '16px 40px' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Upload Video
            </span>
          </a>
          <a href="#how-it-works" className="btn-secondary" style={{ textDecoration: 'none', fontSize: '16px', padding: '16px 40px' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                <path d="M10 8l6 4-6 4V8z" fill="currentColor"/>
              </svg>
              Try Demo
            </span>
          </a>
        </div>

        {/* Stats row */}
        <div style={{
          display: 'flex', justifyContent: 'center', gap: '40px', flexWrap: 'wrap',
          padding: '24px 40px',
          background: 'rgba(0,0,0,0.4)',
          backdropFilter: 'blur(20px)',
          borderRadius: '16px',
          border: '1px solid rgba(0,255,136,0.08)',
          maxWidth: '600px',
          margin: '0 auto',
        }}>
          {[
            { value: '60fps', label: 'Frame Rate' },
            { value: '4K', label: 'Resolution' },
            { value: '99%', label: 'Accuracy' },
            { value: 'WebM', label: 'Alpha Export' },
          ].map((stat) => (
            <div key={stat.label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '22px', fontWeight: 800, color: '#00ff88', fontFamily: "'Space Grotesk', sans-serif" }}>{stat.value}</div>
              <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.35)', letterSpacing: '0.06em', marginTop: '2px' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom fade */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        height: '200px',
        background: 'linear-gradient(to top, #000, transparent)',
        pointerEvents: 'none',
      }} />

      <style>{`
        @media (max-width: 1024px) {
          .hero-cards { display: none !important; }
        }
      `}</style>
    </section>
  );
}
