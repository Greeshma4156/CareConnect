const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');  // Import the cors package
const app = express();
const port = 3000;

app.use(cors());  // Enable CORS for all routes
app.use(express.json());  // To parse incoming JSON requests

// Create a transporter for sending emails via Gmail
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'greeshmareddyvangeti@gmail.com', // Your Gmail address
    pass: 'moij avxu hiqn vmoi' // Your Gmail password or app-specific password
  }
});

// POST route to send email
app.post('/send-email', (req, res) => {
  const { email, subject, message } = req.body;

  const mailOptions = {
    from: 'greeshmareddyvangeti@gmail.com', // Sender address
    to: email, // Recipient address
    subject: subject, // Subject line
    text: message // Plain text body
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      return res.status(500).send(error.toString());
    }
    res.send('Email sent: ' + info.response);
  });
});

// Start the server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
