
const mongoose = require('mongoose');

// Create the structure for each dream entry
const entrySchema = new mongoose.Schema({
    title: String,
    description: String,
    mood: String,
    category: String
});

// Create a model using the schema so we can work with dream entries in MongoDB
const Entry = mongoose.model('Entry', entrySchema);

// Export the Entry model so it can be used in other files
module.exports = Entry;

