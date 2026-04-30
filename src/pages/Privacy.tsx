export default function Privacy() {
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
          Privacy Policy
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.4)', marginBottom: '48px' }}>
          Last updated: {new Date().toLocaleDateString()}
        </p>

        <div style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.8, fontSize: '15px' }}>
          <h2 style={{ color: '#00ff88', fontSize: '24px', marginTop: '32px', marginBottom: '16px', fontFamily: "'Space Grotesk', sans-serif" }}>
            Your Privacy Matters
          </h2>
          <p style={{ marginBottom: '24px' }}>
            MorBack is committed to protecting your privacy. All file processing happens on our secure servers, but we do NOT store your files permanently.
          </p>

          <h2 style={{ color: '#00ff88', fontSize: '24px', marginTop: '32px', marginBottom: '16px', fontFamily: "'Space Grotesk', sans-serif" }}>
            What We Collect
          </h2>
          <ul style={{ marginBottom: '24px', paddingLeft: '24px' }}>
            <li>Temporary file uploads for processing (deleted immediately after processing)</li>
            <li>Basic analytics (page views, browser type)</li>
            <li>No personal information, no accounts required</li>
          </ul>

          <h2 style={{ color: '#00ff88', fontSize: '24px', marginTop: '32px', marginBottom: '16px', fontFamily: "'Space Grotesk', sans-serif" }}>
            How We Use Data
          </h2>
          <p style={{ marginBottom: '24px' }}>
            Your uploaded files are processed on our server and deleted immediately after the processed file is returned to you. We do not store, view, or share your files with anyone.
          </p>

          <h2 style={{ color: '#00ff88', fontSize: '24px', marginTop: '32px', marginBottom: '16px', fontFamily: "'Space Grotesk', sans-serif" }}>
            Third-Party Services
          </h2>
          <p style={{ marginBottom: '24px' }}>
            We do not use any third-party tracking or analytics services. Your data stays between you and our server.
          </p>

          <h2 style={{ color: '#00ff88', fontSize: '24px', marginTop: '32px', marginBottom: '16px', fontFamily: "'Space Grotesk', sans-serif" }}>
            Contact
          </h2>
          <p style={{ marginBottom: '24px' }}>
            If you have any questions about this Privacy Policy, please join our Discord community.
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
