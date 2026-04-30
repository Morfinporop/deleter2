@echo off
echo ========================================
echo MorBack - Pushing Express 5.x fix
echo ========================================
echo.

git add .
git commit -m "Fix Express 5.x - Use middleware instead of routes"
git push origin main

echo.
echo ========================================
echo Fix pushed to GitHub!
echo Railway will auto-deploy in ~8-10 min
echo ========================================
pause
