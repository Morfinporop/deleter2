import { useEffect, useRef, useState } from 'react';

const steps = [
  {
    number: '01',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12" stroke="#00ff88" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Upload Video or Image',
    desc: 'Drag & drop your video or image with green background. Supports MP4, WebM, MOV, PNG, JPG and more formats.',
    detail: 'Instant file analysis',
  },
  {
    number: '02',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="7" height="7" rx="1" stroke="#00ff88" strokeWidth="2"/>
        <rect x="14" y="3" width="7" height="7" rx="1" stroke="#00ff88" strokeWidth="2"/>
        <rect x="3" y="14" width="7" height="7" rx="1" stroke="#00ff88" strokeWidth="2"/>
        <rect x="14" y="14" width="7" height="7" rx="1" stroke="#00ff88" strokeWidth="2"/>
      </svg>
    ),
    title: 'Adjust Settings',
    desc: 'Fine-tune sensitivity and edge smoothness for perfect results. Choose your chroma key color (green, blue, or custom).',
    detail: 'Auto-optimized settings',
  },
  {
    number: '03',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="3" fill="#00ff88"/>
        <path d="M12 1v4M12 19v4M23 12h-4M5 12H1" stroke="#00ff88" strokeWidth="2" strokeLinecap="round"/>
        <path d="M18.364 5.636l-2.828 2.828M8.464 15.536l-2.828 2.828M18.364 18.364l-2.828-2.828M8.464 8.464L5.636 5.636" stroke="#00ff88" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Automatic Processing',
    desc: 'Advanced chroma key algorithm removes green background while preserving all frames, audio, and quality. No manual work required.',
    detail: 'Real-time processing',
  },
  {
    number: '04',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" stroke="#00ff88" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Download Result',
    desc: 'Download your processed video with transparency (WebM) or image (PNG). Audio is preserved in videos, ready for editing.',
    detail: 'WebM/PNG with alpha',
  },
];

export default function HowItWorks() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="how-it-works" ref={ref} style={{ padding: '120px 24px', position: 'relative', overflow: 'hidden' }}>
      {/* Background glow */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '800px', height: '400px',
        background: 'radial-gradient(ellipse, rgba(0,255,136,0.04) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{
          textAlign: 'center', marginBottom: '80px',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s ease',
        }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'rgba(0,255,136,0.06)', border: '1px solid rgba(0,255,136,0.15)',
            borderRadius: '100px', padding: '5px 14px', marginBottom: '20px',
          }}>
            <span style={{ fontSize: '11px', color: '#00ff88', fontWeight: 600, letterSpacing: '0.1em' }}>HOW IT WORKS</span>
          </div>
          <h2 style={{
            fontSize: 'clamp(32px, 5vw, 56px)',
            fontWeight: 800, color: '#fff',
            fontFamily: "'Space Grotesk', sans-serif",
            letterSpacing: '-0.03em', marginBottom: '16px',
          }}>
            From Upload to{' '}
            <span className="gradient-text">Transparent Output</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '18px', maxWidth: '500px', margin: '0 auto' }}>
            Four simple steps to perfect background removal in minutes.
          </p>
        </div>

        {/* Steps */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '24px',
          position: 'relative',
        }}>
          {/* Connector line */}
          <div style={{
            position: 'absolute',
            top: '52px',
            left: '12.5%',
            right: '12.5%',
            height: '1px',
            background: 'linear-gradient(90deg, transparent, rgba(0,255,136,0.2), rgba(0,255,136,0.4), rgba(0,255,136,0.2), transparent)',
            pointerEvents: 'none',
            display: 'none',
          }} className="connector-line" />

          {steps.map((step, i) => (
            <div
              key={step.number}
              className="card-hover glass"
              style={{
                padding: '32px 28px',
                borderRadius: '16px',
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(40px)',
                transition: `all 0.8s cubic-bezier(0.23,1,0.32,1) ${i * 0.15}s`,
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Glow corner */}
              <div style={{
                position: 'absolute', top: 0, right: 0,
                width: '100px', height: '100px',
                background: 'radial-gradient(circle at top right, rgba(0,255,136,0.08), transparent)',
                pointerEvents: 'none',
              }} />

              {/* Number */}
              <div style={{
                fontSize: '64px', fontWeight: 900, lineHeight: 1,
                color: 'rgba(0,255,136,0.06)',
                fontFamily: "'Space Grotesk', sans-serif",
                position: 'absolute', top: '16px', right: '20px',
                letterSpacing: '-0.04em',
              }}>
                {step.number}
              </div>

              {/* Icon */}
              <div style={{
                width: '56px', height: '56px', borderRadius: '14px',
                background: 'rgba(0,255,136,0.08)',
                border: '1px solid rgba(0,255,136,0.15)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '20px',
              }}>
                {step.icon}
              </div>

              <h3 style={{
                fontSize: '18px', fontWeight: 700, color: '#fff',
                marginBottom: '12px', fontFamily: "'Space Grotesk', sans-serif",
              }}>
                {step.title}
              </h3>
              <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.45)', lineHeight: 1.7, marginBottom: '16px' }}>
                {step.desc}
              </p>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: '6px',
                background: 'rgba(0,255,136,0.08)', borderRadius: '100px',
                padding: '4px 12px',
              }}>
                <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#00ff88' }} />
                <span style={{ fontSize: '11px', color: '#00ff88', fontWeight: 500 }}>{step.detail}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
