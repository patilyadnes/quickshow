@echo off
echo Installing QuickShow FullStack Dependencies...
echo.

echo Installing client dependencies...
cd client
call npm install
if %errorlevel% neq 0 (
    echo Error installing client dependencies
    pause
    exit /b 1
)
echo Client dependencies installed successfully!

echo.
echo Installing server dependencies...
cd ..\server
call npm install
if %errorlevel% neq 0 (
    echo Error installing server dependencies
    pause
    exit /b 1
)
echo Server dependencies installed successfully!

echo.
echo All dependencies installed successfully!
echo You can now run start-dev.bat to start the development environment.
pause
