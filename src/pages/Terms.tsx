export default function Terms() {
  return (
    <div style={{ minHeight: '100vh', background: '#000', color: '#fff', padding: '120px 24px 60px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{
          fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 900,
          fontFamily: "'Space Grotesk', sans-serif",
          marginBottom: '16px',
          background: 'linear-gradient(135deg, #ffffff, #00ff88)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}>
          Terms of Service
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.4)', marginBottom: '48px' }}>
          Last updated: {new Date().toLocaleDateString()}
        </p>

        <div style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.8, fontSize: '15px' }}>
          <h2 style={{ color: '#00ff88', fontSize: '24px', marginTop: '32px', marginBottom: '16px', fontFamily: "'Space Grotesk', sans-serif" }}>
            100% Free Service
          </h2>
          <p style={{ marginBottom: '24px' }}>
            MorBack is completely free to use. No payment required, no subscription, no hidden fees. We will never charge you for using this service.
          </p>

          <h2 style={{ color: '#00ff88', fontSize: '24px', marginTop: '32px', marginBottom: '16px', fontFamily: "'Space Grotesk', sans-serif" }}>
            Acceptable Use
          </h2>
          <ul style={{ marginBottom: '24px', paddingLeft: '24px' }}>
            <li>Use the service for legal purposes only</li>
            <li>Do not upload illegal, harmful, or copyrighted content without permission</li>
            <li>Do not attempt to abuse or overload the service</li>
            <li>Do not use automated scripts to mass-process files</li>
          </ul>

          <h2 style={{ color: '#00ff88', fontSize: '24px', marginTop: '32px', marginBottom: '16px', fontFamily: "'Space Grotesk', sans-serif" }}>
            Service Limitations
          </h2>
          <p style={{ marginBottom: '24px' }}>
            While we strive for 100% uptime, we cannot guarantee uninterrupted service. The service is provided "as is" without warranties of any kind.
          </p>

          <h2 style={{ color: '#00ff88', fontSize: '24px', marginTop: '32px', marginBottom: '16px', fontFamily: "'Space Grotesk', sans-serif" }}>
            File Handling
          </h2>
          <p style={{ marginBottom: '24px' }}>
            Uploaded files are processed on our server and immediately deleted after processing is complete. We do not store your files permanently.
          </p>

          <h2 style={{ color: '#00ff88', fontSize: '24px', marginTop: '32px', marginBottom: '16px', fontFamily: "'Space Grotesk', sans-serif" }}>
            Intellectual Property
          </h2>
          <p style={{ marginBottom: '24px' }}>
            You retain all rights to your uploaded content. We claim no ownership over files you process through our service.
          </p>

          <h2 style={{ color: '#00ff88', fontSize: '24px', marginTop: '32px', marginBottom: '16px', fontFamily: "'Space Grotesk', sans-serif" }}>
            Changes to Terms
          </h2>
          <p style={{ marginBottom: '24px' }}>
            We may update these terms from time to time. Continued use of the service constitutes acceptance of any changes.
          </p>
        </div>

        <a href="/" style={{
          display: 'inline-block',
          marginTop: '48px',
          padding: '14px 32px',
          background: 'linear-gradient(135deg, #00ff88, #00cc6a)',
          color: '#000',
          textDecoration: 'none',
          borderRadius: '8px',
          fontWeight: 700,
          fontFamily: "'Space Grotesk', sans-serif",
        }}>
          ← Back to Home
        </a>
      </div>
    </div>
  );
}
