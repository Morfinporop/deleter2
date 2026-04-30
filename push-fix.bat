@echo off
echo ========================================
echo MorBack - Pushing Express 5.x fix
echo ========================================
echo.

git add .
git commit -m "Fix Express 5.x path routing error"
git push origin main

echo.
echo ========================================
echo Fix pushed to GitHub!
echo Railway will auto-deploy in ~8-10 min
echo ========================================
pause
