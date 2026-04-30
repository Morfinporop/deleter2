# MorBack — AI Video & Image Background Removal

Professional AI-powered background removal tool for videos and images. **100% Free Forever**. Built with React + Node.js + Python rembg for server-side processing.

## Features

- ✨ **AI-Powered**: Uses Python rembg (U2-Net model) for professional background removal
- 🎥 **Video & Image Support**: Process both videos (MP4, WebM, MOV) and images (PNG, JPG)
- 🔊 **Audio Preservation**: Keeps original audio track in processed videos
- 🎯 **No Green Screen Required**: Works with any background
- 📦 **Batch Processing**: Upload multiple files for processing
- 🖥️ **Server-Side Processing**: All heavy processing done on Railway server
- 💯 **100% Free Forever**: No payment, no limits, no subscription
- 📦 **Export Options**: WebM with alpha channel for videos, PNG for images
- ⚡ **Professional Quality**: Frame-perfect results with clean edges

## Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS 4
- **Backend**: Node.js 22, Express.js
- **AI/ML**: Python rembg (U2-Net model), OpenCV
- **Video Processing**: OpenCV, FFmpeg
- **Image Processing**: PIL, rembg
- **Build**: Vite 7
- **Deployment**: Railway with Docker

## How It Works

1. **Upload** video or image with any background
2. **AI Processing** automatically segments foreground from background
3. **Download** result with transparency (WebM for video, PNG for images)

### AI Models Used:

- **Images**: Segformer (image segmentation model from Hugging Face)
- **Videos**: BodyPix (person segmentation with TensorFlow.js)

## Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Railway Deployment

This project is configured for deployment on Railway.

### ⚠️ Important: Express 5.x Fix Applied
The project uses Express 5.x which requires `app.get('/*')` instead of `app.get('*')` for catch-all routes. This has been fixed in both server files.

### Prerequisites
- Railway account
- GitHub repository: `Morfinporop/deleter`
- Branch: `main`

### Environment Variables
```
PORT=8080
NODE_ENV=production
```

### Deployment Steps

1. **Connect Repository** to Railway
2. **Configure Build**:
   - Build Command: `npm install && npm run build`
   - Start Command: `node server.js`
   - Port: 8080

3. **Deploy**: Railway will automatically build and deploy

### Port Configuration
The app listens on `process.env.PORT` (Railway provides this) with fallback to `8080`.

## Project Structure

```
morback/
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── HeroSection.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── DemoSection.tsx
│   │   ├── VideoToolReal.tsx  # Main AI processing component
│   │   ├── Features.tsx
│   │   ├── FAQ.tsx
│   │   ├── Footer.tsx
│   │   └── Loader.tsx
│   ├── index.css
│   ├── App.tsx
│   └── main.tsx
├── public/
│   └── images/
├── server.js              # Express server for production
├── railway.json          # Railway configuration
├── vite.config.ts
└── package.json
```

## Performance Notes

- **Model Loading**: AI models load on first use (~2-5MB download)
- **Processing Speed**: 
  - Images: Near instant
  - Videos: Real-time to 2x speed depending on length
- **Memory**: Requires ~500MB RAM for video processing
- **Browser Support**: Modern browsers with WebGL support

## Browser Compatibility

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

Requires:
- WebGL support
- Modern JavaScript (ES2020+)
- MediaRecorder API
- Canvas API

## License

Private project for Morfinporop.

## Credits

Built with:
- [TensorFlow.js](https://www.tensorflow.org/js)
- [BodyPix](https://github.com/tensorflow/tfjs-models/tree/master/body-pix)
- [Transformers.js](https://xenova.github.io/transformers.js/)
- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
