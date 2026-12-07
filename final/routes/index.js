var express = require('express');
var router = express.Router();

// Import the Entry model
var Entry = require('../models/Entry');

/* GET home page. */
router.get('/', async function (req, res, next) {
  try {
    // Get all dreams from the database
    var entries = await Entry.find();

    // Display the dreams on the homepage
    res.render('index', {
      title: 'Dream Diary',
      entries: entries
    });

  } catch (error) {
    next(error);
  }
});

module.exports = router;

