# 🚀 MorBack - Quick Start Guide

## Проблема с Railway решена!

**Ошибка:** "Auto deploy unavailable - Connected branch does not exist"  
**Причина:** Ветка `main` не существует в репозитории `Morfinporop/deleter`  
**Решение:** Создать ветку и залить код ⬇️

---

## 📦 Шаг 1: Залить код на GitHub

### Для Windows:
Двойной клик на файл: `deploy-to-github.bat`

Или в командной строке:
```cmd
git init
git add .
git commit -m "MorBack - Production Ready"
git branch -M main
git remote add origin https://github.com/Morfinporop/deleter.git
git push -u origin main --force
```

### Для Linux/Mac:
```bash
chmod +x .git-init.sh
./.git-init.sh
```

Или вручную:
```bash
git init
git add .
git commit -m "MorBack - Production Ready"
git branch -M main
git remote add origin https://github.com/Morfinporop/deleter.git
git push -u origin main --force
```

---

## 🔗 Шаг 2: Подключить Railway

1. Открыть **Railway Dashboard**
2. Выбрать проект MorBack
3. Зайти в **Settings** → **Service** → **Source**
4. Нажать **Disconnect** (если подключено)
5. Нажать **Connect to GitHub repository**
6. Выбрать: `Morfinporop/deleter`
7. **Branch:** `main`
8. Нажать **Connect**

✅ Railway автоматически начнет деплой!

---

## ⏱️ Шаг 3: Дождаться деплоя

Railway выполнит:
- ✅ Detect Dockerfile
- ✅ Build Docker image (5-8 минут)
- ✅ Install Node.js + Python
- ✅ Install dependencies
- ✅ Build frontend (`npm run build`)
- ✅ Start server on port 8080

**Время первого деплоя:** ~8-10 минут

---

## 🌐 Шаг 4: Получить URL

После успешного деплоя:

1. Railway Dashboard → **Deployments**
2. Нажать на последний деплой
3. Скопировать **Public URL** (например: `morback.up.railway.app`)
4. Открыть в браузере

✅ Сайт работает!

---

## 🔍 Проверить логи

Если что-то не работает:

1. Railway Dashboard → **Deployments** → Latest
2. **View Logs**
3. Искать ошибки красным цветом

### Частые ошибки:

**"Python not found"**
→ Проверить Dockerfile, должен быть `python3`

**"Module not found"**  
→ Запустить `npm install` локально
→ Убедиться что package.json правильный

**"Port already in use"**
→ Проверить что используется `process.env.PORT || 8080`

---

## 🛠️ Локальное тестирование

Перед деплоем на Railway, можно протестировать локально:

```bash
# Установить зависимости
npm install
pip3 install -r requirements.txt

# Собрать фронтенд
npm run build

# Запустить сервер
npm start

# Открыть http://localhost:8080
```

**Важно:** Для полной функциональности нужен Python с rembg!

---

## 📋 Checklist перед деплоем

- [ ] Код залит на GitHub в ветку `main`
- [ ] Файлы видны на https://github.com/Morfinporop/deleter
- [ ] Railway подключен к репозиторию
- [ ] Railway подключен к ветке `main`
- [ ] В логах Railway видно "Building..."

---

## 🎯 Что должно быть в репозитории

Проверить на GitHub что есть все файлы:

```
deleter/
├── Dockerfile          ← ОБЯЗАТЕЛЬНО
├── package.json        ← ОБЯЗАТЕЛЬНО
├── server-processing.js ← ОБЯЗАТЕЛЬНО
├── process-video.py    ← ОБЯЗАТЕЛЬНО
├── requirements.txt    ← ОБЯЗАТЕЛЬНО
├── railway.json
├── dist/               ← После npm run build
├── src/
└── public/
```

---

## 🆘 Альтернативные методы деплоя

### Метод 1: Railway CLI
```bash
npm i -g @railway/cli
railway login
railway link
railway up
```

### Метод 2: Использовать Nixpacks вместо Dockerfile
Если Dockerfile не работает:
1. Railway Settings → Build
2. Builder: `Nixpacks`
3. Сохранить

Railway будет использовать `nixpacks.toml` вместо Dockerfile.

---

## ✅ Результат

После успешного деплоя:

- ✅ Сайт доступен по URL
- ✅ Можно загружать файлы
- ✅ Обработка работает на сервере
- ✅ Python rembg удаляет фон
- ✅ Скачивание работает

---

## 🎬 Видео и звук

**Видео:**
- Все кадры сохранены ✅
- Длительность правильная ✅
- Звук синхронизирован ✅
- WebM с alpha ✅

**Изображения:**
- Идеальные края ✅
- Без зеленых полос ✅
- PNG с alpha ✅

---

## 💰 100% Free Forever

- Без платежей
- Без подписок
- Без лимитов*

*Railway Free Tier: $5/месяц кредитов (достаточно для умеренного использования)

---

## 📞 Поддержка

**Discord:** https://discord.gg/morback  
**GitHub Issues:** https://github.com/Morfinporop/deleter/issues

---

**MorBack** 🎬 — Professional AI Background Removal
