@echo off
echo Starting QuickShow FullStack Development Environment...
echo.

echo Installing dependencies for client...
cd client
call npm install
if %errorlevel% neq 0 (
    echo Error installing client dependencies
    pause
    exit /b 1
)

echo Installing dependencies for server...
cd ..\server
call npm install
if %errorlevel% neq 0 (
    echo Error installing server dependencies
    pause
    exit /b 1
)

echo.
echo Starting development servers...
echo Client will be available at: http://localhost:5173
echo Server will be available at: http://localhost:3000
echo.

start "QuickShow Client" cmd /k "cd client && npm run dev"
timeout /t 3 /nobreak >nul
start "QuickShow Server" cmd /k "cd server && npm run server"

echo Development environment started!
echo Press any key to exit this window...
pause >nul
