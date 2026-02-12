// const express = require('express');
// const cors = require('cors');
// require('dotenv').config();
// const mongoose = require('mongoose')


// const app = express();
// app.use(cors()); // This allows the connection
// app.use(express.json());

// let messageLogs = []; // This stores your history

// // --- THE LOGS API (Add this block!) ---
// app.get('/api/logs', (req, res) => {
//   res.json(messageLogs);
// });
// // Database Connection
// mongoose.connect(process.env.MONGO_URI)
//   .then(() => console.log("MongoDB Connected!"))
//   .catch(err => console.log("DB Error:", err));

// app.get('/', (req, res) => res.send("API is running..."));

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server started on port ${PORT}`));

// // --- THE SEND API ---
// app.post('/api/send', (req, res) => {
//   const { platform, recipients, subject, message } = req.body;
  
//   const newEntry = {
//     id: messageLogs.length + 1,
//     platform,
//     count: recipients.length,
//     message,
//     date: new Date().toLocaleString()
//   };

//   messageLogs.push(newEntry);
//   console.log("✅ Message Processed:", newEntry);
//   res.status(200).json({ success: true, log: newEntry });
// });

// app.listen(5000, () => {
//   console.log("🚀 Server is live on http://localhost:5000");
// });

// const express = require('express');
// const nodemailer = require('nodemailer');
// const twilio = require('twilio');
// const cors = require('cors');
// require('dotenv').config();

// const app = express();
// app.use(cors());
// app.use(express.json());

// // Nodemailer Config (Email ke liye)
// const transporter = nodemailer.createTransport({
//     service: 'gmail',
//     auth: {
//         user: process.env.EMAIL_USER,
//         pass: process.env.EMAIL_PASS // Gmail App Password use karein
//     }
// });

// // Twilio Config (SMS & WhatsApp ke liye)
// const twilioClient = new twilio(process.env.TWILIO_SID, process.env.TWILIO_TOKEN);

// // --- API ROUTES ---

// // 1. Email API
// // app.post('/api/send-email', (req, res) => {
// //     const { to, subject, text } = req.body;
// //     const mailOptions = { from: process.env.EMAIL_USER, to, subject, text };

// //     transporter.sendMail(mailOptions, (error, info) => {
// //         if (error) return res.status(500).send(error.toString());
// //         res.send('Email Sent Successfully!');
// //     });
// // });

// // // 2. SMS/WhatsApp API
// // app.post('/api/send-msg', async (req, res) => {
// //     const { to, message, type } = req.body; // type: 'sms' or 'whatsapp'
// //     try {
// //         const fromNumber = type === 'whatsapp' ? `whatsapp:${process.env.TWILIO_WA_NUM}` : process.env.TWILIO_PHONE;
// //         const toNumber = type === 'whatsapp' ? `whatsapp:${to}` : to;

// //         await twilioClient.messages.create({
// //             body: message,
// //             from: fromNumber,
// //             to: toNumber
// //         });
// //         res.send(`${type} Sent!`);
// //     } catch (err) {
// //         res.status(500).send(err.message);
// //     }
// // });
// // backend/server.js mein ye add karein
// app.post('/api/send-msg-all', async (req, res) => {
//     const { channel, title, message, recipients } = req.body;

//     try {
//         if (channel === "email") {
//             // Nodemailer loop
//             for (let email of recipients) {
//                 await transporter.sendMail({
//                     from: process.env.EMAIL_USER,
//                     to: email,
//                     subject: title,
//                     text: message
//                 });
//             }
//         } else {
//             // Twilio SMS/WhatsApp loop
//             for (let phone of recipients) {
//                 const isWA = channel === "whatsapp" ? "whatsapp:" : "";
//                 await twilioClient.messages.create({
//                     body: message,
//                     from: channel === "whatsapp" ? `whatsapp:${process.env.TWILIO_WA_NUM}` : process.env.TWILIO_PHONE,
//                     to: `${isWA}${phone}`
//                 });
//             }
//         }
//         res.status(200).send({ success: true });
//     } catch (err) {
//         res.status(500).send({ error: err.message });
//     }
// });

// app.listen(5000, () => console.log("Server running on port 5000"));

const express = require('express');
const mongoose = require('mongoose');
const nodemailer = require('nodemailer');
const twilio = require('twilio');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("✅ MongoDB Connected"))
    .catch(err => console.log("❌ DB Error:", err));

// Database Schema (Logs save karne ke liye)
const MessageLog = mongoose.model('Log', {
    channel: String,
    title: String,
    message: String,
    date: { type: Date, default: Date.now }
});

// APIs Setup
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
});
const twilioClient = new twilio(process.env.TWILIO_SID, process.env.TWILIO_TOKEN);

// Route to Send and Save
app.post('/api/send-msg-all', async (req, res) => {
    const { channel, title, message, recipients } = req.body;
    try {
        for (let target of recipients) {
            if (channel === "email") {
                await transporter.sendMail({ from: process.env.EMAIL_USER, to: target, subject: title, text: message });
            } else {
                const isWA = channel === "whatsapp" ? "whatsapp:" : "";
                await twilioClient.messages.create({
                    body: message,
                    from: channel === "whatsapp" ? `whatsapp:${process.env.TWILIO_WA_PHONE}` : process.env.TWILIO_PHONE,
                    to: `${isWA}${target}`
                });
            }
        }
        // Save to MongoDB
        await new MessageLog({ channel, title, message }).save();
        res.status(200).json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(5000, () => console.log("🚀 Server running on port 5000"));