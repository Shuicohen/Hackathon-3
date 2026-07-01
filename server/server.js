const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const dotenv = require('dotenv');
dotenv.config();

const app = express();

// Enable CORS for all routes
app.use(cors());
app.use(express.static('public'));

// Redirect root to home.html
app.get('/', (req, res) => {
    res.redirect('/home.html');
});

// Serve project data from JSON file
app.get('/api/projects', (req, res) => {
    try {
        const filePath = path.join(__dirname, '..', 'projects.json');
        const projectsData = fs.readFileSync(filePath, 'utf-8');
        const projects = JSON.parse(projectsData);
        res.json(projects);
    } catch (error) {
        res.status(500).json({ error: 'Failed to load projects.' });
    }
});

// NOTE: The contact form was replaced by a WhatsApp CTA on contact.html.
// The old `app.post('/contact', ...)` handler (and body-parser) were removed
// because nothing submits to it anymore.

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

