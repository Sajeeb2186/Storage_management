# 🚀 Quick Start Guide

## File Storage System - Getting Started

### ✅ What's Complete

**Backend (100% Complete)**
- User authentication with JWT
- File upload system (images, PDFs, documents)
- Folder hierarchy management
- Favorites/starring system
- Storage quota tracking
- Password reset with verification codes
- All API endpoints tested and working

**Frontend (Authentication Complete)**
- Login page with Google Sign-in UI
- Registration with terms & conditions
- Forgot Password with 6-digit OTP verification
- Password reset flow
- Responsive design matching your screenshots

### 🎯 To Start the Application

**1. Start MongoDB**
```bash
# Make sure MongoDB is running
mongod
# or if using systemd
sudo systemctl start mongod
```

**2. Start Backend Server**
```bash
cd /home/sajeeb/web/projects/Storage-Management-System
npm run dev
```
Server runs on: `http://localhost:5000`

**3. Start Frontend**
```bash
cd /home/sajeeb/web/projects/Storage-Management-System/client
npm start
```
Frontend runs on: `http://localhost:3000`

### 🔑 Test the Authentication

1. Go to `http://localhost:3000`
2. Click "Sign Up" to create an account
3. Fill in:
   - Name: Your Name
   - Email: test@example.com
   - Password: password123
   - Confirm Password: password123
   - Check "Terms & Conditions"
4. Click "Sign Up"
5. You'll be logged in automatically!

### 🧪 Test Forgot Password

1. Click "Forgot Password" on login page
2. Enter your email
3. Check console/terminal for verification code (in development mode)
4. Enter the 6-digit code
5. Set new password
6. Login with new password

### 📂 Old Client Backup

Your old client code is backed up at:
```
/home/sajeeb/web/projects/Storage-Management-System/client-old
```

### 🛠️ Next Development Steps

The main app pages need to be built:

1. **Home Dashboard** - Show folders and recent files
2. **Folders Page** - Browse folders, create new folders
3. **All Files** - List all files with filters (images, PDFs, etc.)
4. **Favorites** - Show starred folders and files
5. **Calendar** - Show files scheduled on calendar
6. **Profile** - User profile with storage usage
7. **Settings** - Change password, preferences
8. **Support** - Help and support page

### 📋 API Testing

Use these credentials to test:
- Email: test@example.com
- Password: password123

Or create your own account!

### 🐛 Troubleshooting

**MongoDB Connection Error:**
```bash
# Check if MongoDB is running
sudo systemctl status mongod
```

**Port Already in Use:**
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

**Dependencies Missing:**
```bash
# Backend
npm install

# Frontend
cd client && npm install
```

### 📞 Ready to Build More?

The backend is fully functional and waiting! Just need to build the remaining frontend pages to match your designs.

Would you like me to continue building:
- The main dashboard?
- File upload interface?
- Folder management?
- Or any specific page?

---

**Current Status:** Backend 100% ✅ | Authentication UI 100% ✅ | Main App UI 0% 🚧
