import { useEffect, useRef, useState } from 'react';

const features = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke="#00ff88" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Automatic Processing',
    desc: 'No manual settings required. AI automatically analyzes each frame and removes background intelligently. Just upload and let the AI do the work.',
    tag: 'Zero Config',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="3" fill="#00ff88"/>
        <path d="M12 2v4M12 18v4M2 12h4M18 12h4M5.64 5.64l2.83 2.83M15.54 15.54l2.83 2.83M5.64 18.37l2.83-2.83M15.54 8.46l2.83-2.83" stroke="#00ff88" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    title: 'AI-Powered Segmentation',
    desc: 'Uses TensorFlow.js, BodyPix, and Transformers.js models for intelligent background detection. Handles complex scenes, hair, and fine details with professional precision.',
    tag: 'Machine Learning',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="7" width="20" height="14" rx="2" stroke="#00ff88" strokeWidth="2"/>
        <path d="M16 3h2a2 2 0 012 2v2M8 3H6a2 2 0 00-2 2v2" stroke="#00ff88" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Video & Image Support',
    desc: 'Process both videos and images. Green screen removal with chroma key for any color background. Supports all popular formats.',
    tag: 'Versatile',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" stroke="#00ff88" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Alpha Channel Export',
    desc: 'Export with full transparency preserved in WebM format. Perfect for compositing, overlays, and professional post-production.',
    tag: 'Export',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M9 18V5l12-2v13M9 13c0 1.66-1.34 3-3 3s-3-1.34-3-3 1.34-3 3-3 3 1.34 3 3z" stroke="#00ff88" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="18" cy="16" r="3" stroke="#00ff88" strokeWidth="2"/>
      </svg>
    ),
    title: 'Audio Preservation',
    desc: 'Unlike most tools, we preserve the original audio track from your video. No sound loss — perfect for productions and content creation.',
    tag: 'Complete Output',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="3" width="20" height="14" rx="2" stroke="#00ff88" strokeWidth="2"/>
        <path d="M8 21h8M12 17v4" stroke="#00ff88" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Browser-Based Processing',
    desc: 'All processing happens directly in your browser. No cloud uploads required, your video stays private and secure on your device.',
    tag: 'Privacy First',
  },
];

export default function Features() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.05 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="features" ref={ref} style={{ padding: '120px 24px', position: 'relative' }}>
      {/* BG decoration */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0,
        height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(0,255,136,0.15), transparent)',
      }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{
          textAlign: 'center', marginBottom: '72px',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s ease',
        }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'rgba(0,255,136,0.06)', border: '1px solid rgba(0,255,136,0.15)',
            borderRadius: '100px', padding: '5px 14px', marginBottom: '20px',
          }}>
            <span style={{ fontSize: '11px', color: '#00ff88', fontWeight: 600, letterSpacing: '0.1em' }}>CAPABILITIES</span>
          </div>
          <h2 style={{
            fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 800,
            color: '#fff', fontFamily: "'Space Grotesk', sans-serif",
            letterSpacing: '-0.03em', marginBottom: '16px',
          }}>
            Why <span className="gradient-text">MorBack</span> Stands Apart
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '18px', maxWidth: '500px', margin: '0 auto' }}>
            Professional-grade tools built for creators, studios, and productions.
          </p>
        </div>

        {/* Feature grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '20px',
        }}>
          {features.map((feat, i) => (
            <div
              key={feat.title}
              className="card-hover glass"
              style={{
                padding: '28px', borderRadius: '16px',
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(30px)',
                transition: `all 0.7s cubic-bezier(0.23,1,0.32,1) ${i * 0.1}s`,
                position: 'relative', overflow: 'hidden',
              }}
            >
              {/* Hover shimmer */}
              <div style={{
                position: 'absolute', inset: 0, pointerEvents: 'none',
                background: 'linear-gradient(135deg, rgba(0,255,136,0.03) 0%, transparent 60%)',
              }} />

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                <div style={{
                  width: '48px', height: '48px', flexShrink: 0,
                  borderRadius: '12px',
                  background: 'rgba(0,255,136,0.08)',
                  border: '1px solid rgba(0,255,136,0.12)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {feat.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                    <h3 style={{
                      fontSize: '16px', fontWeight: 700, color: '#fff',
                      fontFamily: "'Space Grotesk', sans-serif",
                    }}>{feat.title}</h3>
                    <span style={{
                      fontSize: '10px', color: '#00ff88', fontWeight: 600,
                      background: 'rgba(0,255,136,0.08)', padding: '2px 8px',
                      borderRadius: '100px', border: '1px solid rgba(0,255,136,0.15)',
                      letterSpacing: '0.06em',
                    }}>{feat.tag}</span>
                  </div>
                  <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.45)', lineHeight: 1.65 }}>
                    {feat.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom comparison row */}
        <div style={{
          marginTop: '60px', padding: '40px',
          borderRadius: '24px',
          background: 'rgba(0,0,0,0.4)',
          border: '1px solid rgba(0,255,136,0.08)',
          backdropFilter: 'blur(20px)',
          opacity: visible ? 1 : 0,
          transition: 'all 0.8s ease 0.5s',
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '32px',
          }}>
            {[
              { label: 'Supported Formats', value: '10+', sub: 'MP4, WebM, MOV, AVI...' },
              { label: 'Processing Speed', value: 'Real-time', sub: 'Frame-by-frame analysis' },
              { label: 'Max Resolution', value: '4K', sub: '3840×2160 supported' },
              { label: 'Privacy', value: '100%', sub: 'Processed in-browser' },
              { label: 'Output Formats', value: 'WebM+α', sub: 'Alpha transparency' },
            ].map(item => (
              <div key={item.label} style={{ textAlign: 'center' }}>
                <div style={{
                  fontSize: '28px', fontWeight: 900, color: '#00ff88',
                  fontFamily: "'Space Grotesk', sans-serif",
                  marginBottom: '4px',
                }}>{item.value}</div>
                <div style={{ fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.7)', marginBottom: '4px' }}>{item.label}</div>
                <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)' }}>{item.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
