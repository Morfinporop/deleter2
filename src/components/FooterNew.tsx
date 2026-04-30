const studios = [
  'MorStudio', 'Maicrosoft', 'FnStudio', 'PixelForge Studio', 'NeonFrame',
  'BlackMint Studio', 'GreenCore Lab', 'VisionCraft', 'MotionGlass', 'NovaFrame',
  'AlphaCut Studio', 'DarkLeaf Digital', 'RenderMint', 'ClearFrame', 'LayerForge',
];

const TickerRow = ({ reverse = false }: { reverse?: boolean }) => {
  const items = [...studios, ...studios];
  return (
    <div style={{ overflow: 'hidden', width: '100%' }}>
      <div style={{
        display: 'flex', gap: '0',
        width: 'max-content',
        animation: `ticker ${reverse ? 40 : 30}s linear infinite ${reverse ? 'reverse' : 'normal'}`,
      }}>
        {items.map((name, i) => (
          <div
            key={i}
            style={{
              padding: '12px 32px',
              display: 'flex', alignItems: 'center', gap: '12px',
              whiteSpace: 'nowrap',
            }}
          >
            <span style={{
              fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.25)',
              fontFamily: "'Space Grotesk', sans-serif",
              letterSpacing: '0.04em',
            }}>
              {name}
            </span>
            <span style={{ color: 'rgba(0,255,136,0.2)', fontSize: '10px' }}>◆</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default function FooterNew() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Top divider */}
      <div style={{
        height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(0,255,136,0.15), transparent)',
      }} />

      {/* Ticker section */}
      <div style={{
        padding: '32px 0',
        borderBottom: '1px solid rgba(0,255,136,0.05)',
        background: 'rgba(0,0,0,0.5)',
      }}>
        <div style={{ marginBottom: '16px', opacity: 0.6 }}>
          <TickerRow />
        </div>
        <TickerRow reverse />
      </div>

      {/* Main footer content */}
      <div style={{
        background: 'rgba(0,0,0,0.8)',
        backdropFilter: 'blur(20px)',
        padding: '60px 24px 40px',
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '48px',
            marginBottom: '48px',
          }}>
            {/* Brand */}
            <div style={{ gridColumn: 'span 1' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                <div style={{
                  width: '36px', height: '36px', borderRadius: '8px',
                  background: 'linear-gradient(135deg, #00ff88, #00cc6a)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: '0 0 16px rgba(0,255,136,0.3)',
                }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M21 7L13 15L9 11L3 17" stroke="#000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M21 7H15M21 7V13" stroke="#000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 700, fontSize: '20px', color: '#fff',
                }}>
                  Mor<span style={{ color: '#00ff88' }}>Back</span>
                </span>
              </div>
              <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.35)', lineHeight: 1.7, maxWidth: '240px', marginBottom: '24px' }}>
                Professional AI-powered background removal for videos and images. Free forever, processed on server.
              </p>
              
              {/* Discord Only */}
              <a 
                href="https://discord.gg/morback" 
                target="_blank" 
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 18px',
                  borderRadius: '8px',
                  background: 'rgba(88,101,242,0.1)',
                  border: '1px solid rgba(88,101,242,0.3)',
                  color: '#5865f2',
                  textDecoration: 'none',
                  fontSize: '13px',
                  fontWeight: 600,
                  fontFamily: "'Space Grotesk', sans-serif",
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.background = 'rgba(88,101,242,0.15)';
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(88,101,242,0.5)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.background = 'rgba(88,101,242,0.1)';
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(88,101,242,0.3)';
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.865-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.028C.533 9.046-.32 13.58.099 18.058a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
                </svg>
                Join Discord
              </a>
            </div>

            {/* Links */}
            <div>
              <div style={{
                fontSize: '11px', fontWeight: 700, color: 'rgba(255,255,255,0.3)',
                letterSpacing: '0.1em', marginBottom: '16px',
                fontFamily: "'Space Grotesk', sans-serif",
              }}>
                PRODUCT
              </div>
              <a href="#how-it-works" style={{ display: 'block', fontSize: '14px', color: 'rgba(255,255,255,0.4)', textDecoration: 'none', marginBottom: '10px', transition: 'color 0.3s ease' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#00ff88'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.4)'; }}>
                How It Works
              </a>
              <a href="#tool" style={{ display: 'block', fontSize: '14px', color: 'rgba(255,255,255,0.4)', textDecoration: 'none', marginBottom: '10px', transition: 'color 0.3s ease' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#00ff88'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.4)'; }}>
                AI Processing
              </a>
              <a href="#features" style={{ display: 'block', fontSize: '14px', color: 'rgba(255,255,255,0.4)', textDecoration: 'none', marginBottom: '10px', transition: 'color 0.3s ease' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#00ff88'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.4)'; }}>
                Features
              </a>
              <a href="#faq" style={{ display: 'block', fontSize: '14px', color: 'rgba(255,255,255,0.4)', textDecoration: 'none', marginBottom: '10px', transition: 'color 0.3s ease' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#00ff88'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.4)'; }}>
                FAQ
              </a>
            </div>

            <div>
              <div style={{
                fontSize: '11px', fontWeight: 700, color: 'rgba(255,255,255,0.3)',
                letterSpacing: '0.1em', marginBottom: '16px',
                fontFamily: "'Space Grotesk', sans-serif",
              }}>
                RESOURCES
              </div>
              <a href="#" style={{ display: 'block', fontSize: '14px', color: 'rgba(255,255,255,0.4)', textDecoration: 'none', marginBottom: '10px', transition: 'color 0.3s ease' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#00ff88'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.4)'; }}>
                Documentation
              </a>
              <a href="#" style={{ display: 'block', fontSize: '14px', color: 'rgba(255,255,255,0.4)', textDecoration: 'none', marginBottom: '10px', transition: 'color 0.3s ease' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#00ff88'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.4)'; }}>
                API Reference
              </a>
              <a href="#" style={{ display: 'block', fontSize: '14px', color: 'rgba(255,255,255,0.4)', textDecoration: 'none', marginBottom: '10px', transition: 'color 0.3s ease' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#00ff88'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.4)'; }}>
                Video Tutorials
              </a>
              <a href="#" style={{ display: 'block', fontSize: '14px', color: 'rgba(255,255,255,0.4)', textDecoration: 'none', marginBottom: '10px', transition: 'color 0.3s ease' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#00ff88'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.4)'; }}>
                Support
              </a>
            </div>

            <div>
              <div style={{
                fontSize: '11px', fontWeight: 700, color: 'rgba(255,255,255,0.3)',
                letterSpacing: '0.1em', marginBottom: '16px',
                fontFamily: "'Space Grotesk', sans-serif",
              }}>
                LEGAL
              </div>
              <a href="/privacy" style={{ display: 'block', fontSize: '14px', color: 'rgba(255,255,255,0.4)', textDecoration: 'none', marginBottom: '10px', transition: 'color 0.3s ease' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#00ff88'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.4)'; }}>
                Privacy Policy
              </a>
              <a href="/terms" style={{ display: 'block', fontSize: '14px', color: 'rgba(255,255,255,0.4)', textDecoration: 'none', marginBottom: '10px', transition: 'color 0.3s ease' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#00ff88'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.4)'; }}>
                Terms of Service
              </a>
              <a href="/cookies" style={{ display: 'block', fontSize: '14px', color: 'rgba(255,255,255,0.4)', textDecoration: 'none', marginBottom: '10px', transition: 'color 0.3s ease' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#00ff88'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.4)'; }}>
                Cookie Policy
              </a>
              <a href="/contact" style={{ display: 'block', fontSize: '14px', color: 'rgba(255,255,255,0.4)', textDecoration: 'none', marginBottom: '10px', transition: 'color 0.3s ease' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#00ff88'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.4)'; }}>
                Contact Us
              </a>
            </div>
          </div>

          {/* Bottom bar */}
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            paddingTop: '32px',
            borderTop: '1px solid rgba(255,255,255,0.05)',
            flexWrap: 'wrap', gap: '16px',
          }}>
            <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.25)' }}>
              © {year} MorBack. All rights reserved. Free Forever.
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#00ff88', boxShadow: '0 0 6px #00ff88' }} />
              <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.25)' }}>
                100% Free • Server Processing • No Payment Required
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
