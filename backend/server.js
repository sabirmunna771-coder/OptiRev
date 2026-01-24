require('dotenv').config(); // Load password from .env
const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');

const app = express();

// 1. Allow React (localhost:3000) to talk to this server
app.use(cors({ origin: 'http://localhost:3000' })); 
app.use(express.json());

// 2. Configure Hostinger SMTP (Updated for Reliability)
const transporter = nodemailer.createTransport({
  host: "smtp.hostinger.com",
  port: 587,             // Try Port 587 instead of 465
  secure: false,         // Must be FALSE for port 587
  auth: {
    user: "no-reply@optirevhealthcare.com",
    pass: "OptiRev@79256", 
  },
  tls: {
    rejectUnauthorized: false // Helps fix local certificate errors
  }
});

// 3. The API Route
app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message } = req.body;

  try {
    await transporter.sendMail({
      from: '"OptiRev Website" <no-reply@optirevhealthcare.com>',
      to: "contact@optirevhealthcare.com",
      cc: "optirevhealthcare@gmail.com",
      replyTo: email,
      subject: `New Inquiry: ${subject}`,
      html: `
        <h3>New Message from Website (Localhost)</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong><br/>${message}</p>
      `,
    });
    console.log("Email sent successfully");
    res.status(200).json({ success: true, message: "Email Sent" });
  } catch (error) {
    console.error("Error sending email:", error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// 4. Start the Server
const PORT = 5000;
app.listen(PORT, () => console.log(`Backend Server running on port ${PORT}`));