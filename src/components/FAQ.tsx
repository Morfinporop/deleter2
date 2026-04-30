import { useState, useEffect, useRef } from 'react';

const faqs = [
  {
    q: 'What file formats are supported?',
    a: 'MorBack supports videos (MP4, WebM, MOV, AVI) and images (PNG, JPG, JPEG). Any format your browser can decode will work. For best results, we recommend MP4 (H.264) for videos and PNG/JPG for images.',
  },
  {
    q: 'Can I process images as well as videos?',
    a: 'Yes! MorBack works with both videos and images. Simply upload your file with a green (or any solid color) background, adjust the settings if needed, and process. Images export as PNG with transparency, videos as WebM.',
  },
  {
    q: 'How do I download the processed file?',
    a: 'After processing completes, click the download button. Videos are exported as WebM with alpha (transparency) channel. Images are exported as PNG with transparency. Both formats preserve the transparent background perfectly.',
  },
  {
    q: 'How long does processing take?',
    a: 'Processing time depends on video length, resolution, and your device\'s hardware. Short clips (under 30 seconds) typically process in real-time or faster. Images process almost instantly. All processing happens in your browser using optimized algorithms.',
  },
  {
    q: 'Are my files uploaded to a server?',
    a: 'No. All processing happens entirely in your browser using JavaScript and Web APIs. Your files never leave your device — complete privacy and security. No server uploads, no data collection, no cloud storage.',
  },
  {
    q: 'Will audio be preserved in videos?',
    a: 'Yes! Unlike many background removal tools, MorBack preserves the original audio track from your video. The output WebM file will have both the processed video with transparency and the original audio.',
  },
  {
    q: 'Do I need a green screen to use this tool?',
    a: 'No! Our AI models can detect and remove any background automatically. The tool uses advanced machine learning (TensorFlow.js, BodyPix, Transformers.js) to segment the foreground from background intelligently, no chroma key required.',
  },
  {
    q: 'How accurate is the AI background removal?',
    a: 'The AI uses state-of-the-art segmentation models trained on millions of images. It can accurately detect people, objects, and complex edges including hair and fine details. Results are professional-quality and ready for production use.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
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
    <section id="faq" ref={ref} style={{ padding: '120px 24px', position: 'relative' }}>
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0,
        height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(0,255,136,0.15), transparent)',
      }} />

      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{
          textAlign: 'center', marginBottom: '64px',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s ease',
        }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'rgba(0,255,136,0.06)', border: '1px solid rgba(0,255,136,0.15)',
            borderRadius: '100px', padding: '5px 14px', marginBottom: '20px',
          }}>
            <span style={{ fontSize: '11px', color: '#00ff88', fontWeight: 600, letterSpacing: '0.1em' }}>FAQ</span>
          </div>
          <h2 style={{
            fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 800,
            color: '#fff', fontFamily: "'Space Grotesk', sans-serif",
            letterSpacing: '-0.03em', marginBottom: '16px',
          }}>
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '17px' }}>
            Everything you need to know about MorBack.
          </p>
        </div>

        {/* FAQ Items */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {faqs.map((faq, i) => (
            <div
              key={i}
              style={{
                borderRadius: '14px',
                border: `1px solid ${open === i ? 'rgba(0,255,136,0.2)' : 'rgba(0,255,136,0.06)'}`,
                background: open === i ? 'rgba(0,255,136,0.04)' : 'rgba(0,0,0,0.4)',
                backdropFilter: 'blur(16px)',
                overflow: 'hidden',
                transition: 'all 0.4s ease',
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(20px)',
                transitionDelay: `${i * 0.06}s`,
              }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                style={{
                  width: '100%', padding: '22px 24px',
                  background: 'transparent', border: 'none',
                  cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  gap: '16px', textAlign: 'left',
                }}
              >
                <span style={{
                  fontSize: '15px', fontWeight: 600,
                  color: open === i ? '#fff' : 'rgba(255,255,255,0.75)',
                  fontFamily: "'Space Grotesk', sans-serif",
                  transition: 'color 0.3s ease',
                  lineHeight: 1.4,
                }}>
                  {faq.q}
                </span>
                <div style={{
                  width: '28px', height: '28px', flexShrink: 0,
                  borderRadius: '8px',
                  background: open === i ? 'rgba(0,255,136,0.15)' : 'rgba(255,255,255,0.05)',
                  border: `1px solid ${open === i ? 'rgba(0,255,136,0.3)' : 'rgba(255,255,255,0.08)'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'all 0.3s ease',
                  transform: open === i ? 'rotate(45deg)' : 'rotate(0deg)',
                }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                    <path d="M12 5v14M5 12h14" stroke={open === i ? '#00ff88' : 'rgba(255,255,255,0.4)'} strokeWidth="2.5" strokeLinecap="round"/>
                  </svg>
                </div>
              </button>

              <div style={{
                maxHeight: open === i ? '300px' : '0',
                overflow: 'hidden',
                transition: 'max-height 0.4s cubic-bezier(0.23,1,0.32,1)',
              }}>
                <div style={{ padding: '0 24px 22px', borderTop: '1px solid rgba(0,255,136,0.06)' }}>
                  <p style={{
                    fontSize: '14px', color: 'rgba(255,255,255,0.5)',
                    lineHeight: 1.75, marginTop: '16px',
                  }}>
                    {faq.a}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
