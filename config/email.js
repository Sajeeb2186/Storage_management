const nodemailer = require('nodemailer');

// Create reusable transporter
const createTransporter = () => {
  // Check if email credentials are configured
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASSWORD) {
    throw new Error('Email credentials not configured. Please set EMAIL_USER and EMAIL_PASSWORD in .env file');
  }

  console.log('Email Config:', {
    user: process.env.EMAIL_USER,
    hasPassword: !!process.env.EMAIL_PASSWORD
  });

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD
    }
  });

  return transporter;
};

// Send OTP email
const sendOTPEmail = async (email, otp, name) => {
  try {
    console.log(`Attempting to send OTP email to: ${email}`);
    
    const transporter = createTransporter();

    const mailOptions = {
      from: `"Jotter - File Storage" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'Verify Your Email - OTP Code',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body {
              font-family: Arial, sans-serif;
              line-height: 1.6;
              color: #333;
              max-width: 600px;
              margin: 0 auto;
            }
            .container {
              background: #ffffff;
              padding: 40px;
              border-radius: 10px;
            }
            .header {
              text-align: center;
              margin-bottom: 30px;
            }
            .otp-box {
              background: #FDB813;
              color: #1A202C;
              font-size: 32px;
              font-weight: bold;
              padding: 20px;
              text-align: center;
              border-radius: 8px;
              letter-spacing: 8px;
              margin: 30px 0;
            }
            .footer {
              margin-top: 30px;
              padding-top: 20px;
              border-top: 1px solid #E2E8F0;
              font-size: 12px;
              color: #718096;
              text-align: center;
            }
            .warning {
              background: #FFF5F5;
              border-left: 4px solid #E53E3E;
              padding: 15px;
              margin: 20px 0;
              border-radius: 4px;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1 style="color: #1A202C; margin: 0;">Welcome to Storage Management System!</h1>
            </div>
            
            <p>Hi <strong>${name}</strong>,</p>
            
            <p>Thank you for registering with us! To complete your registration and verify your email address, please use the One-Time Password (OTP) below:</p>
            
            <div class="otp-box">${otp}</div>
            
            <p>This OTP is valid for <strong>10 minutes</strong>. Please do not share this code with anyone.</p>
            
            <div class="warning">
              <strong>⚠️ Security Notice:</strong> If you did not request this code, please ignore this email. Your account is safe.
            </div>
            
            <p>If you have any questions or need assistance, feel free to contact our support team.</p>
            
            <p>Best regards,<br>
            <strong>Storage Management Team</strong></p>
            
            <div class="footer">
              <p>This is an automated email. Please do not reply to this message.</p>
              <p>&copy; ${new Date().getFullYear()} Storage Management System. All rights reserved.</p>
            </div>
          </div>
        </body>
        </html>
      `
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('✅ OTP Email sent successfully:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('❌ Email sending error:', error.message);
    console.error('Error details:', {
      code: error.code,
      command: error.command,
      response: error.response,
      responseCode: error.responseCode
    });
    return { success: false, error: error.message };
  }
};

module.exports = {
  sendOTPEmail
};
