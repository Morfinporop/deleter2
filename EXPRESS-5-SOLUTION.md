# ✅ Express 5.x - Правильное решение

## ❌ Проблема

```
PathError [TypeError]: Missing parameter name at index 2: /*
originalPath: '/*'
```

Express 5.x НЕ поддерживает wildcard routes (`*` или `/*`) в `app.get()`.

## ✅ Решение: Использовать middleware

### ❌ НЕ работает в Express 5.x:
```javascript
// Это НЕ работает
app.get('*', (req, res) => { ... })
app.get('/*', (req, res) => { ... })
```

### ✅ РАБОТАЕТ в Express 5.x:
```javascript
// Используем middleware вместо route
app.use((req, res, next) => {
  if (req.method === 'GET' && !req.path.startsWith('/api')) {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  } else {
    next();
  }
});
```

## 📝 Что изменено

### server-processing.js
```javascript
// БЫЛО (не работает):
app.get('/*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

// СТАЛО (работает):
app.use((req, res, next) => {
  if (req.method === 'GET' && !req.path.startsWith('/api')) {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  } else {
    next();
  }
});
```

### server.js
```javascript
// БЫЛО (не работает):
app.get('/*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

// СТАЛО (работает):
app.use((req, res) => {
  if (req.method === 'GET') {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  }
});
```

## 🔍 Почему это работает

1. **Middleware** (`app.use()`) - обрабатывает ВСЕ запросы
2. **Проверка метода** - только GET запросы
3. **Исключение API** - не трогаем `/api/*` пути
4. **Fallback** - все остальное → index.html (для SPA)

## 📊 Порядок middleware:

```javascript
1. app.use(express.static('dist'))     // Статика
2. app.post('/api/process', ...)       // API endpoint
3. app.use((req, res, next) => {...})  // SPA fallback
```

## 🚀 Деплой исправления

```bash
git add .
git commit -m "Fix Express 5.x - Use middleware for SPA routing"
git push origin main
```

Railway автоматически пересоберет с исправлением.

## ✅ Ожидаемый результат

Railway логи:
```
✅ Build successful
✅ MorBack server running on port 8080
```

Сайт будет работать:
- ✅ Главная страница: `/`
- ✅ API endpoint: `/api/process`
- ✅ SPA routing: любые пути возвращают index.html

## 📚 Ссылки

- Express 5.x Migration Guide: https://expressjs.com/en/guide/migrating-5.html
- Path-to-regexp changes: https://git.new/pathToRegexpError

---

**Исправлено!** Теперь сервер должен запуститься без ошибок. 🎉
