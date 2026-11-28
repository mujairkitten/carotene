@echo off
REM preview.bat - double-click to preview Carotene locally.
REM The Track Record app uses ES modules, which browsers refuse to load
REM from file://, so double-clicking index.html shows an empty app.
REM This starts a tiny local server (Node built-ins only, nothing installed)
REM and opens http://localhost:8000 in your browser. Ctrl+C stops it.
cd /d "%~dp0"
where node >nul 2>nul || (
  echo Node.js is not installed. Install it from https://nodejs.org/ and try again.
  pause
  exit /b 1
)
node preview.js
pause
