#!/bin/bash

echo "🔧 MorBack - Pushing Express 5.x fix to GitHub..."
echo ""

# Add all files
git add .

# Commit with fix message
git commit -m "Fix Express 5.x path routing error - Change app.get('*') to app.get('/*')"

# Push to main
git push origin main

echo ""
echo "✅ Fix pushed to GitHub!"
echo ""
echo "Railway will auto-deploy in ~8-10 minutes"
echo "Check Railway Dashboard → Deployments for status"
