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
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const fileType = req.body.type;
    const inputPath = req.file.path;
    const outputPath = `${inputPath}_output`;

    if (fileType === 'image') {
      // Process image with Python rembg
      const outputImagePath = `${outputPath}.png`;

      await new Promise((resolve, reject) => {
        const python = spawn('python3', ['process-video.py', inputPath, outputImagePath, 'image']);

        python.stdout.on('data', (data) => {
          console.log(`Python: ${data}`);
        });

        python.stderr.on('data', (data) => {
          console.error(`Python Error: ${data}`);
        });

        python.on('close', (code) => {
          if (code === 0) resolve();
          else reject(new Error(`Python script exited with code ${code}`));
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
      // Process video with Python rembg
      const outputVideoPath = `${outputPath}.webm`;

      await new Promise((resolve, reject) => {
        const python = spawn('python3', ['process-video.py', inputPath, outputVideoPath, 'video']);

        python.stdout.on('data', (data) => {
          const message = data.toString();
          console.log(`Python: ${message}`);
          
          // Extract progress if available
          const progressMatch = message.match(/Progress: ([\d.]+)%/);
          if (progressMatch) {
            const progress = parseFloat(progressMatch[1]);
            // Could send progress via websocket here
          }
        });

        python.stderr.on('data', (data) => {
          console.error(`Python Error: ${data}`);
        });

        python.on('close', (code) => {
          if (code === 0) resolve();
          else reject(new Error(`Python script exited with code ${code}`));
        });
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
    
    // Cleanup on error
    if (req.file && existsSync(req.file.path)) {
      await fs.unlink(req.file.path).catch(() => {});
    }
    
    res.status(500).json({ error: 'Processing failed', message: error.message });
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
