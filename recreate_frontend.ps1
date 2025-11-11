# Script to recreate all frontend source files

Write-Host "Creating frontend source files..." -ForegroundColor Green

# Create directories
New-Item -ItemType Directory -Force -Path "frontend/src/components" | Out-Null
New-Item -ItemType Directory -Force -Path "frontend/src/pages" | Out-Null
New-Item -ItemType Directory -Force -Path "frontend/src/services" | Out-Null

Write-Host "✅ Directories created" -ForegroundColor Green
Write-Host ""
Write-Host "Please run 'cd frontend && npm install' to install dependencies" -ForegroundColor Yellow
Write-Host "Then I'll create the individual React component files" -ForegroundColor Yellow
