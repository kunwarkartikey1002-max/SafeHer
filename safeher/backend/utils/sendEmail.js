const nodemailer = require('nodemailer');

const sendEmail = async (options) => {
  // Use Ethereal for testing or configure your actual SMTP details
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.ethereal.email',
    port: process.env.SMTP_PORT || 587,
    auth: {
      user: process.env.SMTP_EMAIL || 'test@ethereal.email',
      pass: process.env.SMTP_PASSWORD || 'password123',
    },
  });

  const message = {
    from: `${process.env.FROM_NAME || 'SafeHer Support'} <${process.env.FROM_EMAIL || 'noreply@safeher.com'}>`,
    to: options.email,
    subject: options.subject,
    text: options.message,
  };

  const info = await transporter.sendMail(message);

  console.log('Message sent: %s', info.messageId);
};

module.exports = sendEmail;
