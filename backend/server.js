require('dotenv').config();
const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');

const app = express();

// 1. Updated CORS: Allows both your local testing and live production domains
app.use(cors({ 
  origin: [
    'http://localhost:3000', 
    'https://optirevhealthcare.com', 
    'https://www.optirevhealthcare.com'
  ],
  credentials: true
}));

app.use(express.json());

// 2. Configure Hostinger SMTP 
// Standard configuration for Hostinger using Port 465
const transporter = nodemailer.createTransport({
  host: "smtp.hostinger.com",
  port: 465,
  secure: true, 
  auth: {
    user: "no-reply@optirevhealthcare.com",
    pass: "OptiRev@79256", 
  },
  tls: {
    // This ensures local and remote certificate differences don't block the email
    rejectUnauthorized: false 
  }
});

// 3. Updated Route: Listens to BOTH paths to prevent 404
app.post(['/contact', '/api/contact'], async (req, res) => {
  const { name, email, subject, message } = req.body;

  try {
    await transporter.sendMail({
      from: '"OptiRev Website" <no-reply@optirevhealthcare.com>',
      to: "contact@optirevhealthcare.com",
      cc: "optirevhealthcare@gmail.com",
      replyTo: email,
      subject: `New Inquiry: ${subject}`,
      html: `
        <div style="font-family: sans-serif; padding: 20px; color: #1e3a8a;">
          <h2 style="color: #14b8a6;">New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Subject:</strong> ${subject}</p>
          <hr style="border: 0; border-top: 1px solid #eee;" />
          <p><strong>Message:</strong></p>
          <p style="white-space: pre-wrap;">${message}</p>
        </div>
      `,
    });
    
    res.status(200).json({ success: true, message: "Email Sent Successfully" });
  } catch (error) {
    console.error("Error sending email:", error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// 4. Start the Server
// Use Hostinger's environment port if available, otherwise 5000
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend Server running on port ${PORT}`));