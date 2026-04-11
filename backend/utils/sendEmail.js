import nodemailer from 'nodemailer';

export const sendEmail = async (to, text) => {
  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: 'bhavsarparth087@gmail.com',
        pass: 'cyojxocxcvfkzear' // 🔥 paste app password here (no spaces)
      }
    });

    await transporter.sendMail({
      from: 'bhavsarparth087@gmail.com',
      to,
      subject: 'BikeCare Password Reset',
      text
    });

    console.log('✅ Email sent successfully');

  } catch (error) {
    console.error('❌ Email error:', error);
    throw error;
  }
};