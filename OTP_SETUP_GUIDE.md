# Email OTP Verification Setup Guide

## Overview
This application now includes email OTP (One-Time Password) verification for user registration using Gmail SMTP.

## Features
- ✅ 6-digit OTP sent to user's email during registration
- ✅ OTP expires after 10 minutes
- ✅ Resend OTP functionality
- ✅ Email verification required before login
- ✅ Beautiful HTML email templates

## Gmail Setup Instructions

### Step 1: Enable 2-Step Verification
1. Go to your Google Account: https://myaccount.google.com/
2. Navigate to **Security** in the left sidebar
3. Under "Signing in to Google", click **2-Step Verification**
4. Follow the steps to enable 2-Step Verification if not already enabled

### Step 2: Generate App Password
1. Still in **Security** settings, scroll down to "2-Step Verification"
2. At the bottom, click **App passwords**
3. You may need to sign in again
4. Select app: Choose **Mail**
5. Select device: Choose **Other (Custom name)** and enter "Storage System"
6. Click **Generate**
7. Google will show you a 16-character password (e.g., `abcd efgh ijkl mnop`)
8. **Copy this password** - you won't be able to see it again!

### Step 3: Configure Environment Variables
1. Open your `.env` file in the project root
2. Add the following variables:

```env
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=abcdefghijklmnop
```

Replace:
- `your-email@gmail.com` with your actual Gmail address
- `abcdefghijklmnop` with the 16-character app password (remove spaces)

### Example .env File
```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/file-storage-system

# JWT
JWT_SECRET=your-secret-key-here
JWT_EXPIRE=30d

# Email Configuration
EMAIL_USER=johndoe@gmail.com
EMAIL_PASSWORD=abcd efgh ijkl mnop
```

## Registration Flow

### 1. User Registration (Step 1)
- User fills in name, email, password
- System creates user account (not verified)
- OTP is generated and sent to email
- User is redirected to OTP verification page

### 2. OTP Verification (Step 2)
- User enters the 6-digit OTP from email
- System verifies OTP and expiry time
- Upon success, user is marked as verified
- User receives JWT token and is logged in

### 3. Resend OTP
- If OTP expires or user doesn't receive it
- Click "Resend OTP" to get a new code
- Previous OTP is invalidated

## API Endpoints

### POST /api/auth/register
Register a new user and send OTP
```json
{
  "name": "John Doe",
  "email": "john@gmail.com",
  "password": "password123"
}
```

### POST /api/auth/verify-otp
Verify OTP and complete registration
```json
{
  "email": "john@gmail.com",
  "otp": "123456"
}
```

### POST /api/auth/resend-otp
Request a new OTP
```json
{
  "email": "john@gmail.com"
}
```

## Email Template
The OTP email includes:
- Welcome message with user's name
- 6-digit OTP displayed prominently
- Expiry time (10 minutes)
- Security warning
- Professional HTML design with yellow branding

## Security Features
- OTP stored securely (hashed in production recommended)
- OTP expires after 10 minutes
- OTP is deleted after successful verification
- Users cannot login until email is verified
- Resend OTP invalidates previous OTP

## Troubleshooting

### Email Not Sending
1. **Check App Password**: Make sure you're using the 16-character app password, not your Gmail password
2. **Check 2-Step Verification**: Must be enabled on your Google account
3. **Check .env File**: Ensure EMAIL_USER and EMAIL_PASSWORD are set correctly
4. **Check Console**: Look for email sending errors in terminal

### Common Errors

**"Invalid login: 535-5.7.8 Username and Password not accepted"**
- You're using your Gmail password instead of app password
- Generate a new app password and use that

**"OTP has expired"**
- OTP is valid for 10 minutes only
- Click "Resend OTP" to get a new code

**"Email already verified"**
- User already completed verification
- Try logging in instead

## Production Recommendations

1. **Use Environment-Specific Emails**
   - Development: Use a test Gmail account
   - Production: Use a professional email service like SendGrid, AWS SES, or Mailgun

2. **Hash OTPs in Database**
   - Currently OTP is stored in plain text
   - In production, hash it like passwords

3. **Rate Limiting**
   - Limit OTP requests per email (e.g., max 5 per hour)
   - Prevents abuse

4. **Email Service**
   - Gmail has daily sending limits
   - For production, use transactional email service

## Testing
1. Register with a real email address you can access
2. Check your email inbox (and spam folder)
3. Copy the 6-digit OTP
4. Paste it in the verification form
5. You should be logged in automatically

## Support
If you encounter issues:
1. Check terminal logs for errors
2. Verify .env configuration
3. Test with a different email address
4. Check Gmail's "Less secure app access" settings (deprecated)
5. Make sure you're using an App Password, not regular password
