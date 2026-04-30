import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 8080;

console.log(`
╔═══════════════════════════════════════════════════════════╗
║                                                           ║
║   MorBack - AI Background Removal                        ║
║   100% Free Forever                                      ║
║                                                           ║
║   Server: http://localhost:${PORT}                           ║
║   Environment: ${process.env.NODE_ENV || 'development'}                                    ║
║                                                           ║
║   For production with Python processing:                 ║
║   → Use server-processing.js instead                     ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝
`);

// Serve static files from dist directory
app.use(express.static(path.join(__dirname, 'dist')));

// Handle all routes - return index.html for SPA
// Use middleware instead of route for Express 5.x compatibility
app.use((req, res) => {
  // Return index.html for all GET requests
  if (req.method === 'GET') {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ MorBack server running on port ${PORT}`);
});
