const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname)));

// Email configuration (configure with your email service)
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'your-email@gmail.com',
        pass: 'your-app-password'
    }
});

// Contact form submission
app.post('/api/contact', async (req, res) => {
    try {
        const { firstName, lastName, email, phone, company, service, message } = req.body;
        
        const mailOptions = {
            from: 'your-email@gmail.com',
            to: 'info@alwathiqametalworks.ae',
            subject: `New Inquiry from ${firstName} ${lastName}`,
            html: `
                <h2>New Contact Form Submission</h2>
                <p><strong>Name:</strong> ${firstName} ${lastName}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Phone:</strong> ${phone || 'N/A'}</p>
                <p><strong>Company:</strong> ${company || 'N/A'}</p>
                <p><strong>Service Interest:</strong> ${service}</p>
                <p><strong>Message:</strong></p>
                <p>${message}</p>
            `
        };

        await transporter.sendMail(mailOptions);
        
        res.json({ success: true, message: 'Message sent successfully!' });
    } catch (error) {
        console.error('Email error:', error);
        res.status(500).json({ success: false, message: 'Failed to send message' });
    }
});

// Newsletter subscription
app.post('/api/subscribe', async (req, res) => {
    try {
        const { email } = req.body;
        
        const mailOptions = {
            from: 'your-email@gmail.com',
            to: 'info@alwathiqametalworks.ae',
            subject: 'New Newsletter Subscription',
            html: `<p><strong>New subscriber:</strong> ${email}</p>`
        };

        await transporter.sendMail(mailOptions);
        
        res.json({ success: true, message: 'Subscribed successfully!' });
    } catch (error) {
        console.error('Email error:', error);
        res.status(500).json({ success: false, message: 'Failed to subscribe' });
    }
});

// Serve HTML pages
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/portfolio', (req, res) => {
    res.sendFile(path.join(__dirname, 'portfolio.html'));
});

app.get('/sustainability', (req, res) => {
    res.sendFile(path.join(__dirname, 'sustainability.html'));
});

app.get('/engineering', (req, res) => {
    res.sendFile(path.join(__dirname, 'engineering.html'));
});

app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, 'contact.html'));
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});