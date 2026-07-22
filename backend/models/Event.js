const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema({
    title: String,
    date: Date,
    time: String,
    venue: String,
    description: String,
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Event', EventSchema);
