@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo Starting local preview...
where py >nul 2>nul && (start "" http://localhost:8080 & py local-preview.py & goto :end)
where python >nul 2>nul && (start "" http://localhost:8080 & python local-preview.py & goto :end)
echo.
echo Python is not installed. Install it from https://www.python.org/downloads/ (tick "Add python.exe to PATH"), then run this file again.
:end
pause
