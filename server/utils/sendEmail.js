import nodemailer from 'nodemailer';

export const sendEmail = async ({ to, subject, html }) => {
  if (!process.env.EMAIL_USER || process.env.EMAIL_USER === 'placeholder@gmail.com' || !process.env.EMAIL_PASS || process.env.EMAIL_PASS === 'placeholder') {
    return;
  }
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
  });
  await transporter.sendMail({ from: `"AdPluss Media" <${process.env.EMAIL_USER}>`, to, subject, html });
};
