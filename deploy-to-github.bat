@echo off
echo ========================================
echo MorBack - Deploy to GitHub
echo ========================================
echo.

REM Initialize git
git init
echo Git initialized

REM Add all files
git add .
echo Files added

REM Commit
git commit -m "MorBack - AI Background Removal - Production Ready"
echo Committed

REM Rename branch to main
git branch -M main
echo Branch renamed to main

REM Add remote
git remote remove origin 2>NUL
git remote add origin https://github.com/Morfinporop/deleter.git
echo Remote added

REM Push
echo.
echo Pushing to GitHub...
git push -u origin main --force

echo.
echo ========================================
echo Done! Code pushed to GitHub
echo.
echo Next steps:
echo 1. Go to Railway Dashboard
echo 2. Settings - GitHub - Reconnect
echo 3. Select: Morfinporop/deleter
echo 4. Branch: main
echo 5. Save and Deploy!
echo ========================================
pause
