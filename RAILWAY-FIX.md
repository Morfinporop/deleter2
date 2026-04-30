# 🔧 Railway Deployment Fix

## Проблема
```
Auto deploy unavailable
Connected branch does not exist
```

Это значит, что ветка `main` не существует в репозитории `Morfinporop/deleter`.

---

## ✅ Решение 1: Создать ветку main и залить код

### Шаг 1: Подготовить локальный репозиторий

```bash
# В корне проекта MorBack

# Инициализировать Git (если еще не сделано)
git init

# Добавить все файлы
git add .

# Создать коммит
git commit -m "MorBack - AI Background Removal - Production Ready"

# Переименовать ветку в main (если была master)
git branch -M main
```

### Шаг 2: Подключить к GitHub

```bash
# Добавить remote
git remote add origin https://github.com/Morfinporop/deleter.git

# Или если уже добавлен, обновить:
git remote set-url origin https://github.com/Morfinporop/deleter.git

# Залить на main
git push -u origin main --force
```

### Шаг 3: Проверить на GitHub

Зайти на https://github.com/Morfinporop/deleter и убедиться что:
- ✅ Есть ветка `main`
- ✅ Все файлы загружены
- ✅ Виден `Dockerfile`, `package.json`, `server-processing.js`

### Шаг 4: Переподключить Railway

1. Зайти в Railway Dashboard
2. Project Settings → Service
3. GitHub → Reconnect
4. Выбрать: `Morfinporop/deleter`
5. Branch: `main`
6. ✅ Сохранить

Railway автоматически начнет деплой.

---

## ✅ Решение 2: Использовать существующую ветку

Если в репозитории уже есть другая ветка (например `master`):

### В Railway:

1. Settings → Service → GitHub
2. Branch: выбрать существующую ветку (не `main`)
3. Сохранить

### Или переименовать ветку на GitHub:

```bash
# Локально переименовать
git branch -m old-branch main

# Залить
git push origin main

# Удалить старую ветку на GitHub
git push origin --delete old-branch
```

---

## ✅ Решение 3: Railway CLI

Если GUI не работает, использовать CLI:

```bash
# Установить Railway CLI
npm i -g @railway/cli

# Логин
railway login

# Связать с проектом
railway link

# Подключить к GitHub
railway github link

# Выбрать репозиторий и ветку
# Repository: Morfinporop/deleter
# Branch: main

# Деплой
railway up
```

---

## 🔍 Проверка что все правильно

После push на GitHub, убедитесь что в корне репозитория есть:

### Обязательные файлы:
- ✅ `Dockerfile` - для Railway build
- ✅ `package.json` - Node.js зависимости
- ✅ `server-processing.js` - основной сервер
- ✅ `process-video.py` - Python обработка
- ✅ `requirements.txt` - Python зависимости
- ✅ `railway.json` - Railway конфигурация
- ✅ `dist/` - собранный frontend (после `npm run build`)

### Структура должна выглядеть так:
```
deleter/
├── .dockerignore
├── .gitignore
├── Dockerfile              ← ВАЖНО
├── package.json            ← ВАЖНО
├── railway.json            ← ВАЖНО
├── server-processing.js    ← ВАЖНО
├── process-video.py        ← ВАЖНО
├── requirements.txt        ← ВАЖНО
├── dist/                   ← ВАЖНО (после build)
│   └── index.html
├── src/
│   ├── components/
│   ├── pages/
│   └── ...
└── ...
```

---

## 🚀 Quick Fix Script

Автоматический скрипт (Linux/Mac):

```bash
# Дать права на выполнение
chmod +x .git-init.sh

# Запустить
./.git-init.sh
```

Для Windows:
```powershell
# В PowerShell
git init
git add .
git commit -m "MorBack - Production Ready"
git branch -M main
git remote add origin https://github.com/Morfinporop/deleter.git
git push -u origin main --force
```

---

## 📊 После успешного push

Railway автоматически:

1. ✅ Обнаружит изменения в `main`
2. ✅ Начнет Docker build
3. ✅ Установит Node.js + Python
4. ✅ Запустит `npm run build`
5. ✅ Установит Python зависимости
6. ✅ Запустит `server-processing.js`
7. ✅ Откроет на порту 8080

**Deploy время:** ~5-10 минут (первый раз)

---

## ⚠️ Если Railway не видит Dockerfile

### Вариант 1: Указать вручную
Railway Dashboard → Settings → Build:
- Build Method: `Dockerfile`
- Dockerfile Path: `./Dockerfile`

### Вариант 2: Использовать Nixpacks (альтернатива)
Если Dockerfile не работает, можно использовать Nixpacks:

Создать `nixpacks.toml`:
```toml
[phases.setup]
nixPkgs = ["nodejs_22", "python311", "python311Packages.pip"]

[phases.install]
cmds = [
  "npm install",
  "pip install -r requirements.txt"
]

[phases.build]
cmds = ["npm run build"]

[start]
cmd = "node server-processing.js"
```

---

## 🆘 Если все равно не работает

### Проверить логи:
Railway Dashboard → Deployments → Latest → View Logs

### Частые ошибки:

**1. "Branch does not exist"**
→ Создать ветку main: `git push origin main`

**2. "Build failed"**
→ Проверить Dockerfile синтаксис
→ Проверить package.json

**3. "Module not found"**
→ Убедиться что все зависимости в package.json
→ Запустить `npm install` локально

**4. "Python not found"**
→ Убедиться что Dockerfile устанавливает Python
→ Проверить requirements.txt

---

## ✅ Checklist перед деплоем

- [ ] Ветка `main` существует на GitHub
- [ ] Все файлы загружены (Dockerfile, package.json, и т.д.)
- [ ] `npm run build` выполнен локально (dist/ существует)
- [ ] Railway подключен к правильному репозиторию
- [ ] Railway подключен к ветке `main`
- [ ] Environment variables установлены (если нужны)

---

## 🎯 Итоговая команда

```bash
# Все в одной команде
git init && \
git add . && \
git commit -m "MorBack - Ready for Railway" && \
git branch -M main && \
git remote add origin https://github.com/Morfinporop/deleter.git && \
git push -u origin main --force

echo "✅ Done! Now reconnect Railway to main branch"
```

---

После выполнения этих шагов, Railway должен начать автоматический деплой! 🚀
