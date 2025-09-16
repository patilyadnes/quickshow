@echo off
echo Building QuickShow FullStack for Production...
echo.

echo Building client...
cd client
call npm run build
if %errorlevel% neq 0 (
    echo Error building client
    pause
    exit /b 1
)
echo Client built successfully!

echo.
echo Building server...
cd ..\server
call npm run build
if %errorlevel% neq 0 (
    echo Error building server
    pause
    exit /b 1
)
echo Server built successfully!

echo.
echo Production build completed successfully!
echo You can now run start-prod.bat to start the production environment.
pause
