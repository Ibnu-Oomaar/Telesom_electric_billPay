import nodemailer from 'nodemailer';

export const sendVerificationCode = async (email: string, code: string) => {
  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Your Password Reset Verification Code',
      text: `Your verification code is: ${code}`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2 style="color: #333;">Password Reset Request</h2>
          <p>You requested to reset your password. Use the verification code below:</p>
          <div style="font-size: 24px; font-weight: bold; margin: 20px 0; color: #2c3e50;">
            ${code}
          </div>
          <p>This code is valid for 10 minutes.</p>
          <p style="color: gray; font-size: 12px;">If you did not request this, please ignore this email.</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error('Failed to send verification code:', error);
  }
};