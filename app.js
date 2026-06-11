const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const Property = require('./models/Property');
const Contact = require('./models/Contact');

const app = express();

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/hotelVillaDB')
    .then(() => console.log('Connected to MongoDB...'))
    .catch(err => console.error('Could not connect to MongoDB:', err));

// Settings
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

// Routes
// 1. Home Page (Lists 25 properties, supports filtering and search)
app.get('/', async (req, res) => {
    let { location, type } = req.query;
    let query = {};

    if (location) {
        query.location = { $regex: location, $options: 'i' }; // Case-insensitive search
    }
    if (type) {
        query.type = type;
    }

    try {
        const properties = await Property.find(query);
        res.render('index', { properties, searchLocation: location || '', selectedType: type || '' });
    } catch (err) {
        res.status(500).send("Error fetching properties");
    }
});

// 2. Details Page
app.get('/property/:id', async (req, res) => {
    try {
        const property = await Property.findById(req.params.id);
        if (!property) return res.status(404).send('Property not found');
        res.render('details', { property });
    } catch (err) {
        res.status(500).send("Error fetching details");
    }
});

// 3. Contact Page - Render Form
app.get('/contact', (req, res) => {
    res.render('contact', { success: null });
});

// 4. Contact Page - Handle Form Submission
app.use(express.urlencoded({ extended: true }));  

app.post('/contact', async (req, res) => {
    const { name, email, subject, message } = req.body;
    try {
        const newContact = new Contact({ name, email, subject, message });
        await newContact.save();
        res.render('contact', { success: " We will contact you soon." });
    } catch (err) {
        res.status(500).send("Error saving contact message");
    }
});

// Start Server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});