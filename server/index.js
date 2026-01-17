const express = require('express');
const axios = require('axios');
const rateLimit = require('express-rate-limit');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// CORS - Allow all for development as requested
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
    if (req.method === 'OPTIONS') {
        res.header('Access-Control-Allow-Methods', 'PUT, POST, PATCH, DELETE, GET');
        return res.status(200).json({});
    }
    next();
});

// Rate Limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100 // limit each IP to 100 requests per windowMs
});
app.use('/api/', limiter);

// Static files
app.use(express.static(path.join(__dirname, '../client')));

// Logging Middleware
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

// Proxy Endpoint
app.post('/api/chat', async (req, res) => {
    try {
        const { messages, model = 'deepseek-chat', temperature = 0.7 } = req.body;

        // Basic validation
        if (!messages || !Array.isArray(messages)) {
            return res.status(400).json({ error: 'Invalid messages format' });
        }

        console.log(`Forwarding request to DeepSeek API. Model: ${model}, Messages: ${messages.length}`);

        const response = await axios.post(
            'https://api.deepseek.com/chat/completions',
            {
                messages,
                model,
                temperature,
                stream: false
            },
            {
                headers: {
                    'Authorization': `Bearer ${process.env.DEEPSEEK_API_KEY}`,
                    'Content-Type': 'application/json'
                },
                timeout: 60000 // 60s timeout
            }
        );

        res.json(response.data);
    } catch (error) {
        console.error('DeepSeek API Error:', error.response?.data || error.message);

        const status = error.response?.status || 500;
        const errorData = error.response?.data || { message: 'Internal Server Error', details: error.message };

        res.status(status).json({
            error: errorData
        });
    }
});

// Health check
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok' });
});

app.listen(PORT, () => {
    console.log(`✅ DeepSeek Proxy Server running on http://localhost:${PORT}`);
    console.log(`📂 Serving client from ${path.join(__dirname, '../client')}`);
});
