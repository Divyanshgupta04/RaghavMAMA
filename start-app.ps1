# Website Application Startup Script
# PowerShell version

Write-Host "🚀 Starting Website Application..." -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan

# Function to check if a command exists
function Test-Command($cmdname) {
    return [bool](Get-Command -Name $cmdname -ErrorAction SilentlyContinue)
}

# Check prerequisites
Write-Host "`n📋 Checking Prerequisites..." -ForegroundColor Yellow

# Check Node.js
if (Test-Command "node") {
    $nodeVersion = node --version
    Write-Host "✅ Node.js found: $nodeVersion" -ForegroundColor Green
} else {
    Write-Host "❌ Node.js not found. Please install Node.js from https://nodejs.org/" -ForegroundColor Red
    exit 1
}

# Check npm
if (Test-Command "npm") {
    $npmVersion = npm --version
    Write-Host "✅ npm found: v$npmVersion" -ForegroundColor Green
} else {
    Write-Host "❌ npm not found. Please install Node.js from https://nodejs.org/" -ForegroundColor Red
    exit 1
}

# Check if MongoDB is running
Write-Host "`n🗄️  Checking MongoDB..." -ForegroundColor Yellow
$mongoProcess = Get-Process -Name "mongod" -ErrorAction SilentlyContinue
if ($mongoProcess) {
    Write-Host "✅ MongoDB is running" -ForegroundColor Green
} else {
    Write-Host "⚠️  MongoDB may not be running. Attempting to start..." -ForegroundColor Yellow
    try {
        net start MongoDB 2>$null
        Write-Host "✅ MongoDB service started" -ForegroundColor Green
    } catch {
        Write-Host "❌ Could not start MongoDB service. Please ensure MongoDB is installed and configured." -ForegroundColor Red
        Write-Host "   You can start it manually with: net start MongoDB" -ForegroundColor Yellow
    }
}

# Install dependencies if node_modules don't exist
Write-Host "`n📦 Checking Dependencies..." -ForegroundColor Yellow

# Check backend dependencies
if (-not (Test-Path "backend/node_modules")) {
    Write-Host "📦 Installing backend dependencies..." -ForegroundColor Yellow
    Set-Location backend
    npm install
    Set-Location ..
    Write-Host "✅ Backend dependencies installed" -ForegroundColor Green
} else {
    Write-Host "✅ Backend dependencies found" -ForegroundColor Green
}

# Check frontend dependencies
if (-not (Test-Path "node_modules")) {
    Write-Host "📦 Installing frontend dependencies..." -ForegroundColor Yellow
    npm install
    Write-Host "✅ Frontend dependencies installed" -ForegroundColor Green
} else {
    Write-Host "✅ Frontend dependencies found" -ForegroundColor Green
}

Write-Host "`n🚀 Starting Application Services..." -ForegroundColor Cyan
Write-Host "====================================" -ForegroundColor Cyan

# Start backend in a new PowerShell window
Write-Host "🔧 Starting Backend Server (Port 5000)..." -ForegroundColor Yellow
$backendScript = @"
Set-Location '$PWD/backend'
Write-Host '🔧 Backend Server Starting...' -ForegroundColor Green
Write-Host 'Press Ctrl+C to stop the backend server' -ForegroundColor Yellow
npm run dev
"@

Start-Process powershell -ArgumentList "-NoExit", "-Command", $backendScript

# Wait a moment for backend to start
Write-Host "⏳ Waiting for backend to initialize..." -ForegroundColor Yellow
Start-Sleep -Seconds 3

# Start frontend in a new PowerShell window
Write-Host "🎨 Starting Frontend Server (Port 5173)..." -ForegroundColor Yellow
$frontendScript = @"
Set-Location '$PWD'
Write-Host '🎨 Frontend Server Starting...' -ForegroundColor Green
Write-Host 'Press Ctrl+C to stop the frontend server' -ForegroundColor Yellow
npm run dev
"@

Start-Process powershell -ArgumentList "-NoExit", "-Command", $frontendScript

# Wait for services to start
Write-Host "⏳ Waiting for services to start..." -ForegroundColor Yellow
Start-Sleep -Seconds 5

# Open browser
Write-Host "`n🌐 Opening Application..." -ForegroundColor Green
Start-Process "http://localhost:5173"

Write-Host "`n✅ Application Started Successfully!" -ForegroundColor Green
Write-Host "=================================" -ForegroundColor Green
Write-Host "🎨 Frontend: http://localhost:5173" -ForegroundColor Cyan
Write-Host "🔧 Backend:  http://localhost:5000" -ForegroundColor Cyan
Write-Host "`n📧 Email Service: urbanscale01@gmail.com" -ForegroundColor Yellow
Write-Host "`n💡 Tips:" -ForegroundColor Yellow
Write-Host "   • Two PowerShell windows will open for backend and frontend" -ForegroundColor White
Write-Host "   • Use Ctrl+C in each window to stop the services" -ForegroundColor White
Write-Host "   • Check the console output for any errors" -ForegroundColor White
Write-Host "   • MongoDB must be running for full functionality" -ForegroundColor White

Write-Host "`nPress any key to exit this window..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
