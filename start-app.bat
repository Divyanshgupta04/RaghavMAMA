@echo off
title Website Application Startup

echo.
echo =================================
echo 🚀 Starting Website Application...
echo =================================

:: Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js not found. Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
) else (
    echo ✅ Node.js found
)

:: Check if npm is available
npm --version >nul 2>&1
if errorlevel 1 (
    echo ❌ npm not found. Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
) else (
    echo ✅ npm found
)

echo.
echo 🗄️  Checking MongoDB...
:: Try to start MongoDB service if it's not running
net start MongoDB >nul 2>&1
if errorlevel 1 (
    echo ⚠️  Could not start MongoDB service. It may already be running or not installed.
    echo    Please ensure MongoDB is running manually if needed.
) else (
    echo ✅ MongoDB service started
)

echo.
echo 📦 Checking Dependencies...

:: Install backend dependencies if needed
if not exist "backend\node_modules" (
    echo 📦 Installing backend dependencies...
    cd backend
    call npm install
    cd ..
    echo ✅ Backend dependencies installed
) else (
    echo ✅ Backend dependencies found
)

:: Install frontend dependencies if needed
if not exist "node_modules" (
    echo 📦 Installing frontend dependencies...
    call npm install
    echo ✅ Frontend dependencies installed
) else (
    echo ✅ Frontend dependencies found
)

echo.
echo ====================================
echo 🚀 Starting Application Services...
echo ====================================

:: Start backend server in new command window
echo 🔧 Starting Backend Server (Port 5000)...
start "Backend Server" cmd /k "cd /d %CD%\backend && echo 🔧 Backend Server Starting... && echo Press Ctrl+C to stop the backend server && npm run dev"

:: Wait for backend to start
echo ⏳ Waiting for backend to initialize...
timeout /t 3 /nobreak >nul

:: Start frontend server in new command window
echo 🎨 Starting Frontend Server (Port 5173)...
start "Frontend Server" cmd /k "cd /d %CD% && echo 🎨 Frontend Server Starting... && echo Press Ctrl+C to stop the frontend server && npm run dev"

:: Wait for frontend to start
echo ⏳ Waiting for services to start...
timeout /t 5 /nobreak >nul

:: Open browser
echo.
echo 🌐 Opening Application...
start http://localhost:5173

echo.
echo ✅ Application Started Successfully!
echo =================================
echo 🎨 Frontend: http://localhost:5173
echo 🔧 Backend:  http://localhost:5000
echo.
echo 📧 Email Service: urbanscale01@gmail.com
echo.
echo 💡 Tips:
echo    • Two command windows will open for backend and frontend
echo    • Use Ctrl+C in each window to stop the services
echo    • Check the console output for any errors
echo    • MongoDB must be running for full functionality
echo.
echo Press any key to exit this window...
pause >nul
