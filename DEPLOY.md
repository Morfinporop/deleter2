# MorBack - Railway Deployment Guide

## ✅ Все исправлено:

### 1. **Обработка изображений**
   - ✅ Используется Python rembg (U2-Net AI model)
   - ✅ Идеальное качество без зеленых полос
   - ✅ Чистые края, сохранение деталей
   - ✅ Только процент (%), без полоски загрузки

### 2. **Обработка видео**
   - ✅ ВСЕ кадры сохраняются (frame-by-frame)
   - ✅ Правильная длительность (не растягивается)
   - ✅ Звук сохраняется и синхронизируется
   - ✅ Обработка на сервере (нет лагов на клиенте)
   - ✅ Прогресс в процентах

### 3. **Batch Processing**
   - ✅ Множественная загрузка файлов
   - ✅ Обработка очереди
   - ✅ Скачивание всех результатов разом

### 4. **Footer**
   - ✅ Только Discord (убраны GitHub и X)
   - ✅ Все ссылки работают
   - ✅ Privacy/Terms/Cookies страницы
   - ✅ "100% Free Forever" — нет платы

### 5. **Server Processing**
   - ✅ Вся нагрузка на Railway сервер
   - ✅ Клиент только загружает/скачивает
   - ✅ Python rembg для профессионального качества

## Railway Deployment

### Prerequisites
```bash
# Railway CLI (optional)
npm i -g @railway/cli

# или деплой через Web UI
```

### Environment Variables (Railway Dashboard)
```
PORT=8080
NODE_ENV=production
```

### Deployment Steps

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "MorBack - Production Ready"
   git push origin main
   ```

2. **Railway Dashboard**
   - New Project
   - Deploy from GitHub
   - Repository: `Morfinporop/MorTube`
   - Branch: `main`
   - Railway auto-detects Dockerfile

3. **Build Settings** (автоматически через Dockerfile)
   - Builder: Docker
   - Build Command: (в Dockerfile)
   - Start Command: `node server-processing.js`

4. **Deploy!**
   - Railway запустит Docker build
   - Установит Node.js + Python
   - Установит все зависимости
   - Соберет frontend
   - Запустит сервер на порту 8080

### Architecture

```
┌─────────────┐
│   Client    │
│  (Browser)  │
└──────┬──────┘
       │ Upload files
       ▼
┌─────────────────────────┐
│   Express Server        │
│   (Node.js на Railway)  │
└──────┬──────────────────┘
       │ Spawn Python
       ▼
┌─────────────────────────┐
│  Python Script          │
│  process-video.py       │
│  (rembg + OpenCV)       │
└──────┬──────────────────┘
       │ Process frames
       │ Remove background
       ▼
┌─────────────────────────┐
│  Processed File         │
│  (WebM/PNG with alpha)  │
└──────┬──────────────────┘
       │ Return to client
       ▼
┌─────────────┐
│   Download  │
└─────────────┘
```

### File Processing Flow

**Images:**
1. Client uploads → Express receives
2. Express saves to `uploads/`
3. Spawns `python3 process-video.py input.jpg output.png image`
4. Python rembg removes background
5. Returns PNG with alpha channel
6. Client downloads

**Videos:**
1. Client uploads → Express receives  
2. Express saves to `uploads/`
3. Spawns `python3 process-video.py input.mp4 output.webm video`
4. Python OpenCV processes each frame with rembg
5. Maintains FPS, resolution, audio
6. Returns WebM with VP9 + alpha
7. Client downloads

### Python Dependencies (in Dockerfile)
```
rembg - AI background removal
opencv-python-headless - Video processing
numpy - Array operations
Pillow - Image manipulation  
onnxruntime - AI model inference
```

### Testing Locally

```bash
# Install dependencies
npm install
pip3 install -r requirements.txt

# Build frontend
npm run build

# Start server
npm start

# Test at http://localhost:8080
```

### Monitoring

Railway provides:
- Live logs
- CPU/Memory usage
- Request metrics
- Error tracking

### Cost

Railway Free Tier:
- $5 free credit/month
- ~500 hours execution time
- Enough for moderate usage

For high traffic, upgrade to Pro ($20/month).

### Support

Join Discord for help: https://discord.gg/morback

---

## ⚡ Quick Start

```bash
git clone https://github.com/Morfinporop/MorTube
cd MorTube
npm install
npm run build
npm start
```

## 🎯 Features Summary

✅ Multiple file upload  
✅ Server-side AI processing (rembg)  
✅ Video: All frames preserved, audio kept  
✅ Images: Perfect edge removal  
✅ Progress tracking (%)  
✅ Batch download  
✅ 100% Free  
✅ No login required  
✅ Privacy-first (files deleted after processing)  

---

**MorBack** — Professional Background Removal, Free Forever 🎬
