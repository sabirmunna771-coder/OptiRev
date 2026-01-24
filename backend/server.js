require('dotenv').config();
const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');

const app = express();

// 1. Updated CORS: Allows both localhost and your live domain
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
// Using Port 465/Secure:true is standard for live Hostinger environments
const transporter = nodemailer.createTransport({
  host: "smtp.hostinger.com",
  port: 465,
  secure: true, 
  auth: {
    user: "no-reply@optirevhealthcare.com",
    pass: "OptiRev@79256", 
  },
  tls: {
    rejectUnauthorized: false 
  }
});

// 3. The API Route (Updated for Hostinger Compatibility)
// We listen to both '/contact' and '/api/contact' because Hostinger's 
// Node.js Setup often strips the '/api' prefix from the URL.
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
        <h3>New Message from OptiRev Website</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong><br/>${message}</p>
      `,
    });
    
    console.log("Email sent successfully to contact@optirevhealthcare.com");
    res.status(200).json({ success: true, message: "Email Sent Successfully" });
  } catch (error) {
    console.error("Error sending email:", error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// 4. Start the Server
// For Hostinger, the port is often assigned automatically, but 5000 works for local
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend Server running on port ${PORT}`));