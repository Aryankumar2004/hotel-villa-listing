const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
    name: { type: String, required: true },
    type: { type: String, enum: ['Hotel', 'Villa'], required: true },
    location: { type: String, required: true },
    price: { type: Number, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    description: { type: String, required: true },
    image: { type: String, required: true }
});

module.exports = mongoose.model('Property', propertySchema);