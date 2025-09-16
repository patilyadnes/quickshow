z@echo off
echo Starting QuickShow FullStack Production Environment...
echo.

echo Starting production server...
cd server
call npm start
if %errorlevel% neq 0 (
    echo Error starting production server
    pause
    exit /b 1
)
