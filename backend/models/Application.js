const mongoose = require('mongoose');

const ApplicationSchema = new mongoose.Schema({
    name: String,
    email: String,
    regNo: String,
    school: String,
    year: String,
    domain: String,
    whyJoin: String,
    date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Application', ApplicationSchema);