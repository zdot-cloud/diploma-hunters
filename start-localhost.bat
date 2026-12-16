@echo off
cd /d "%~dp0"
echo Starting Diploma Hunters on http://localhost:3000 ...
start "" http://localhost:3000
npx next dev --webpack
pause
