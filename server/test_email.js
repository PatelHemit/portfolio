const nodemailer = require("nodemailer");
require("dotenv").config();

console.log("Using Email:", process.env.EMAIL_USER);
console.log("Using Pass:", process.env.EMAIL_PASS ? "********" : "NOT SET");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const mailOptions = {
  from: process.env.EMAIL_USER,
  to: process.env.EMAIL_USER,
  subject: "Test Email from Portfolio Setup",
  text: "This is a test email to verify Nodemailer settings.",
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.error("Nodemailer Error Details:", error);
  } else {
    console.log("Email sent successfully!", info.response);
  }
});
