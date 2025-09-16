# QuickShow FullStack Development Environment Startup Script
Write-Host "Starting QuickShow FullStack Development Environment..." -ForegroundColor Green
Write-Host ""

# Install dependencies for client
Write-Host "Installing dependencies for client..." -ForegroundColor Yellow
Set-Location -Path "client"
try {
    npm install
    if ($LASTEXITCODE -ne 0) {
        throw "Error installing client dependencies"
    }
    Write-Host "Client dependencies installed successfully!" -ForegroundColor Green
} catch {
    Write-Host "Error installing client dependencies: $_" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

# Install dependencies for server
Write-Host "Installing dependencies for server..." -ForegroundColor Yellow
Set-Location -Path "..\server"
try {
    npm install
    if ($LASTEXITCODE -ne 0) {
        throw "Error installing server dependencies"
    }
    Write-Host "Server dependencies installed successfully!" -ForegroundColor Green
} catch {
    Write-Host "Error installing server dependencies: $_" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host ""
Write-Host "Starting development servers..." -ForegroundColor Green
Write-Host "Client will be available at: http://localhost:5173" -ForegroundColor Cyan
Write-Host "Server will be available at: http://localhost:3000" -ForegroundColor Cyan
Write-Host ""

# Start client in new window
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd client; npm run dev" -WindowStyle Normal

# Wait a moment before starting server
Start-Sleep -Seconds 3

# Start server in new window
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd server; npm run server" -WindowStyle Normal

Write-Host "Development environment started!" -ForegroundColor Green
Write-Host "Press any key to exit this window..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
