# 🚀 Website Application Startup Guide

This guide will help you start both the backend and frontend of your website application.

## 📋 Prerequisites

Before starting, make sure you have these installed:

### 1. Node.js & npm
- **Node.js version 16 or higher**
- Check with: `node --version`
- Check npm with: `npm --version`
- Download from: https://nodejs.org/

### 2. MongoDB
- **MongoDB Community Server**
- Check if running: Open MongoDB Compass or check if service is running
- Download from: https://www.mongodb.com/try/download/community
- **Default connection:** `mongodb://localhost:27017`

### 3. Git (optional)
- For version control
- Check with: `git --version`

---

## 🛠️ Installation & Setup

### Step 1: Install Dependencies

#### Backend Dependencies
```bash
# Navigate to backend directory
cd backend

# Install backend dependencies
npm install
```

#### Frontend Dependencies
```bash
# Navigate back to root directory
cd ..

# Install frontend dependencies
npm install
```

### Step 2: Environment Configuration

The email credentials have been configured in the backend `.env` file:
- **Email:** urbanscale01@gmail.com
- **App Password:** azsxieybjyccootl

The `.env` file is located at: `backend\.env`

---

## 🏃‍♂️ Starting the Application

### Method 1: Manual Start (Recommended for Development)

#### Terminal 1: Start MongoDB (if not running as service)
```bash
# Start MongoDB (Windows)
net start MongoDB

# Or start MongoDB manually (if installed without service)
mongod
```

#### Terminal 2: Start Backend Server
```bash
# Navigate to backend directory
cd backend

# Start backend in development mode (with auto-reload)
npm run dev

# Or start in production mode
npm start
```

You should see:
```
✅ Email service initialized successfully
✅ Connected to MongoDB
🚀 Server running on port 5000
```

#### Terminal 3: Start Frontend Development Server
```bash
# In root directory (Website_New)
npm run dev
```

You should see:
```
VITE v6.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

### Method 2: Quick Start Scripts

I've created helper scripts for you:

#### For Windows PowerShell:
```bash
# Start everything (run from root directory)
./start-app.ps1
```

#### For Windows Command Prompt:
```bash
# Start everything (run from root directory)
start-app.bat
```

---

## 🌐 Application URLs

Once everything is running:

- **Frontend (React):** http://localhost:5173
- **Backend API:** http://localhost:5000
- **API Documentation:** http://localhost:5000/api (if available)

---

## 🔧 Available Features

### Authentication System
- ✅ User Registration with Email Verification
- ✅ User Login with JWT Tokens
- ✅ Password Reset with OTP
- ✅ Protected Routes

### Email Service
- ✅ OTP Verification Emails
- ✅ Welcome Emails
- ✅ Password Reset Emails
- ✅ Professional HTML Templates

### Product Management
- ✅ Product Catalog
- ✅ Product Detail Pages
- ✅ Shopping Cart
- ✅ Wishlist Management

### UI Features
- ✅ Responsive Design (Mobile-First)
- ✅ Dark/Light Theme Toggle
- ✅ Smooth Animations
- ✅ Toast Notifications

---

## 🐛 Troubleshooting

### Common Issues:

#### 1. Backend Won't Start
```bash
# Check if port 5000 is already in use
netstat -ano | findstr :5000

# Kill process using port (replace PID with actual number)
taskkill /PID <PID> /F
```

#### 2. MongoDB Connection Error
```bash
# Check if MongoDB is running
net start MongoDB

# Or check MongoDB service in Services (services.msc)
```

#### 3. Email Service Not Working
- Verify email credentials in `backend\.env`
- Check Gmail App Password is correct
- Ensure "2-Step Verification" is enabled on Gmail account

#### 4. Frontend Build Issues
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

#### 5. CORS Errors
- Backend is configured to accept requests from `http://localhost:5173`
- If using different frontend port, update `CLIENT_URL` in `backend\.env`

---

## 📁 Project Structure

```
Website_New/
├── backend/                 # Backend API Server
│   ├── routes/             # API Routes
│   ├── middleware/         # Auth & Validation Middleware
│   ├── services/          # Email & Other Services
│   ├── models/            # Database Models
│   ├── .env               # Environment Variables
│   ├── server.js          # Main Server File
│   └── package.json       # Backend Dependencies
│
├── src/                   # Frontend React App
│   ├── Components/        # React Components
│   ├── context/          # Context API
│   └── ...
│
├── package.json          # Frontend Dependencies
├── STARTUP_GUIDE.md      # This Guide
└── start-app.*           # Startup Scripts
```

---

## 🔐 Default Test Accounts

For testing, you can create accounts through the registration flow, or use these for development:

```javascript
// Test user data for development
{
  "email": "test@example.com",
  "password": "Test123456",
  "name": "Test User"
}
```

---

## 📧 Email Testing

The system will send emails for:
- **Account Verification:** When user signs up
- **Password Reset:** When user requests password reset
- **Welcome Email:** After successful verification

Check the configured email (urbanscale01@gmail.com) inbox for test emails.

---

## 🚨 Important Notes

1. **Security:** Keep your email credentials secure and never commit them to version control
2. **MongoDB:** Ensure MongoDB is running before starting the backend
3. **Ports:** Default ports are 5000 (backend) and 5173 (frontend)
4. **Environment:** The app is configured for development mode

---

## 📞 Support

If you encounter any issues:
1. Check the console/terminal for error messages
2. Verify all prerequisites are installed
3. Ensure MongoDB is running
4. Check that all dependencies are installed
5. Verify environment variables are correctly set

---

**🎉 Happy Coding! Your full-stack application is ready to run!**
