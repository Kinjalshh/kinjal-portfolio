const express = require('express');
const cors = require('cors');
const fs = require('fs').promises;
const path = require('path');

const app = express();
// Using Port 3002 specifically for Kinjal's portfolio
const PORT = process.env.PORT || 3002; 
const DB_FILE = path.join(__dirname, 'data.json');

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public')); // Serves your Obsidian & Gold frontend

// API Route for the Contact Form
app.post('/api/contact', async (req, res) => {
    try {
        const { name, email, message } = req.body;
        
        console.log(`[KINJAL_SYS] Incoming transmission from: ${name}`);

        // 1. Read the existing database
        let fileData;
        try {
            fileData = await fs.readFile(DB_FILE, 'utf8');
        } catch (err) {
            fileData = '[]'; // Fallback if data.json is missing
        }

        const messages = JSON.parse(fileData || '[]');

        // 2. Format the new message
        const newEntry = {
            id: Date.now(),
            timestamp: new Date().toLocaleString('en-US', { timeZoneName: 'short' }),
            name: name,
            email: email,
            message: message
        };

        // 3. Save to the database
        messages.push(newEntry);
        await fs.writeFile(DB_FILE, JSON.stringify(messages, null, 4));

        // 4. Send success back to frontend
        res.status(200).json({ success: true });

    } catch (error) {
        console.error('[ERROR] Failed to write to database:', error);
        res.status(500).json({ success: false });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`=========================================`);
    console.log(`  Kinjal's Server Active on Port ${PORT}  `);
    console.log(`  Local URL: http://localhost:${PORT}     `);
    console.log(`=========================================`);
});