@echo off
cd /d "%~dp0"
echo Starting HTTP server on port 8000...
echo Access the application at: http://localhost:8000/
python -m http.server 8000
