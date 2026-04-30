import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import multer from 'multer';
import sharp from 'sharp';
import { spawn } from 'child_process';
import fs from 'fs/promises';
import { existsSync } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 8080;

// Multer setup for file uploads
const upload = multer({ 
  dest: 'uploads/',
  limits: { fileSize: 500 * 1024 * 1024 } // 500MB limit
});

// Serve static files from dist directory
app.use(express.static(path.join(__dirname, 'dist')));

// API endpoint BEFORE catch-all
app.post('/api/process', upload.single('file'), async (req, res) => {
  console.log('\n=== NEW PROCESSING REQUEST ===');
  console.log('Time:', new Date().toISOString());
  
  try {
    if (!req.file) {
      console.error('❌ No file uploaded');
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const fileType = req.body.type;
    const inputPath = req.file.path;
    const outputPath = `${inputPath}_output`;
    
    console.log('📁 File:', req.file.originalname);
    console.log('📦 Type:', fileType);
    console.log('💾 Size:', (req.file.size / 1024 / 1024).toFixed(2), 'MB');
    console.log('📂 Input:', inputPath);

    if (fileType === 'image') {
      // Process image with Python rembg
      const outputImagePath = `${outputPath}.png`;

      await new Promise((resolve, reject) => {
        const python = spawn('python3', ['process-video-robust.py', inputPath, outputImagePath, 'image']);

        let errorOutput = '';

        python.stdout.on('data', (data) => {
          console.log(`Python: ${data}`);
        });

        python.stderr.on('data', (data) => {
          const msg = data.toString();
          errorOutput += msg;
          console.error(`Python Error: ${msg}`);
        });

        python.on('close', (code) => {
          if (code === 0) {
            resolve();
          } else {
            reject(new Error(`Image processing failed: ${errorOutput || 'Unknown error'}`));
          }
        });

        python.on('error', (err) => {
          reject(new Error(`Failed to start Python: ${err.message}`));
        });
      });

      // Read and send the processed file
      const processedImage = await fs.readFile(outputImagePath);
      
      // Cleanup
      await fs.unlink(inputPath);
      await fs.unlink(outputImagePath);

      res.setHeader('Content-Type', 'image/png');
      res.send(processedImage);

    } else if (fileType === 'video') {
      // Process video with FFmpeg (via Python script)
      const outputVideoPath = `${outputPath}.webm`;

      await new Promise((resolve, reject) => {
        const python = spawn('python3', ['process-video-robust.py', inputPath, outputVideoPath, 'video']);

        let errorOutput = '';
        let stdOutput = '';

        python.stdout.on('data', (data) => {
          const message = data.toString();
          stdOutput += message;
          console.log(`Python: ${message}`);
        });

        python.stderr.on('data', (data) => {
          const msg = data.toString();
          errorOutput += msg;
          console.error(`Python Error: ${msg}`);
        });

        python.on('close', (code) => {
          if (code === 0) {
            resolve();
          } else {
            reject(new Error(`Video processing failed: ${errorOutput || stdOutput || 'Unknown error'}`));
          }
        });

        python.on('error', (err) => {
          reject(new Error(`Failed to start Python: ${err.message}`));
        });

        // Timeout after 5 minutes
        setTimeout(() => {
          python.kill();
          reject(new Error('Video processing timeout (5 minutes)'));
        }, 5 * 60 * 1000);
      });

      // Read and send processed video
      const processedVideo = await fs.readFile(outputVideoPath);
      
      // Cleanup
      await fs.unlink(inputPath);
      await fs.unlink(outputVideoPath);

      res.setHeader('Content-Type', 'video/webm');
      res.send(processedVideo);
    }

  } catch (error) {
    console.error('Processing error:', error);
    console.error('Error stack:', error.stack);
    
    // Cleanup on error
    if (req.file && existsSync(req.file.path)) {
      await fs.unlink(req.file.path).catch(() => {});
    }
    
    res.status(500).json({ 
      error: 'Processing failed', 
      message: error.message,
      details: error.stack 
    });
  }
});

// Handle all routes - return index.html for SPA
// Use middleware instead of route for Express 5.x compatibility
app.use((req, res, next) => {
  // Only handle GET requests that aren't API calls
  if (req.method === 'GET' && !req.path.startsWith('/api')) {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  } else {
    next();
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`MorBack server running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});
