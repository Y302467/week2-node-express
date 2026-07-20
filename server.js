require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware: JSON Parsing
app.use(express.json());

// Bonus Task: Custom Middleware to Log Requests
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} request to ${req.url}`);
    next();
});

// Task: Serve static HTML page at /
app.use(express.static(path.join(__dirname, 'public')));

// Task: GET / -> "My Week 2 API!" (If requested explicitly as an API endpoint)
app.get('/api', (req, res) => {
    res.send("My Week 2 API!");
});

// Task: POST /user -> Accepts {name, email}; responds "Hello, [name]!"
// Task: Error handling (400 for missing data)
app.post('/user', (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({ error: 'Name and email are required' });
    }

    res.send(`Hello, ${name}!`);
});

// Task: GET /user/:id -> "User [id] profile"
app.get('/user/:id', (req, res) => {
    const { id } = req.params;
    res.send(`User ${id} profile`);
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});