var express = require("express");
var router = express.Router();

// Import the Entry model
var Entry = require("../models/Entry");

/* GET home page. */
router.get("/", async function (req, res, next) {
   try {
      // Get all dreams from the database and sorts from most recently added top to bottom
      var entries = await Entry.find().sort({ _id: -1 });

      // Display the dreams on the homepage
      res.render("index", {
         title: "Dream Diary",
         entries: entries,
      });
   } catch (error) {
      next(error);
   }
});


/* -----------------------------
   CUSTOM API ROUTES
----------------------------- */

// GET /entries
// Retrieve all dream entries
router.get("/entries", async function (req, res) {
   try {
      var entries = await Entry.find().sort({ _id: -1 });

      res.status(200).json(entries);

   } catch (error) {
      res.status(500).json({
         message: "Could not retrieve dream entries.",
         error: error.message
      });
   }
});


// POST /entries
// Add a new dream entry
router.post("/entries", async function (req, res) {
   try {
      // Check that required information is provided

      if (!req.body.title || !req.body.description ||
         !req.body.mood || !req.body.category) {

         return res.status(400).json({
            message: "Please complete all fields before submitting your dream."
         });
      }

      // Create a new dream
      var newEntry = await Entry.create({
         title: req.body.title,
         description: req.body.description,
         mood: req.body.mood,
         category: req.body.category
      });

      // Send the new entry back as JSON
      res.status(201).json({
         message: "Dream successfully added!",
         entry: newEntry
      });

   } catch (error) {
      res.status(500).json({
         message: "Could not save your dream.",
         error: error.message
      });
   }
});

module.exports = router;
