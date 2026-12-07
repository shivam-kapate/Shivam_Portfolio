import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body || {};

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and message are required.'
      });
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const payload = {
      source: 'Shivam Kapate Portfolio',
      submittedAt: new Date().toISOString(),
      name,
      email,
      message,
    };

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: 'shivamkapate0@gmail.com',
      subject: 'Portfolio inquiry from contact form',
      text: JSON.stringify(payload, null, 2),
      html: `<pre style="font-family: Arial, sans-serif; white-space: pre-wrap;">${JSON.stringify(payload, null, 2)}</pre>`,
    };

    await transporter.sendMail(mailOptions);

    return res.status(200).json({
      success: true,
      message: 'Message sent successfully.',
      data: payload,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to send mail.',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
