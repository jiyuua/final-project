
const mongoose = require('mongoose');

// Create the structure for each dream entry
const entrySchema = new mongoose.Schema({
    title: String,
    description: String,
    mood: String,
    category: String
});

// Create the Entry model
const Entry = mongoose.model('Entry', entrySchema);

// Make the model available to other files
module.exports = Entry;

