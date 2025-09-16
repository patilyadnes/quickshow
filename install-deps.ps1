# QuickShow FullStack Dependencies Installation Script
Write-Host "Installing QuickShow FullStack Dependencies..." -ForegroundColor Green
Write-Host ""

# Install client dependencies
Write-Host "Installing client dependencies..." -ForegroundColor Yellow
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

# Install server dependencies
Write-Host "Installing server dependencies..." -ForegroundColor Yellow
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
Write-Host "All dependencies installed successfully!" -ForegroundColor Green
Write-Host "You can now run start-dev.ps1 to start the development environment." -ForegroundColor Cyan
Read-Host "Press Enter to exit"
