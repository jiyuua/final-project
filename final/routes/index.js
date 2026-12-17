// Import Express to create routes for the application
var express = require("express");
var router = express.Router();

// Import the Entry model to access and manage dream entries in MongoDB
var Entry = require("../models/Entry");

// ==========================================
// HOMEPAGE ROUTE
// ==========================================

// GET /
// Display the main Dream Diary homepage
router.get("/", async function (req, res, next) {
   try {
      // Get all dreams entries from the database and sorts them from most recently added top to bottom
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


// ==========================================
// CUSTOM API ROUTES
// ==========================================

// GET /entries
// Retrieve all dream entries  and return them as JSON
router.get("/entries", async function (req, res) {
   try {
      // Get all dreams entries from the database and sorts them from most recently added top to bottom
      var entries = await Entry.find().sort({ _id: -1 });

      // Send the entries back as JSON with a 200 status code
      // 200 means the request was successful
      res.status(200).json(entries);

   } catch (error) {
      // Send an error response if the database request fails
      // 500 means there was a server error
      res.status(500).json({
         message: "Could not retrieve dream entries.",
         error: error.message
      });
   }
});


// POST /entries
// Add and save a new dream entry
router.post("/entries", async function (req, res) {
   try {

      // Check that all required information is provided
      if (!req.body.title || !req.body.description ||
         !req.body.mood || !req.body.category) {

         // Stop the request and send a 400 error if any field is missing
         // 400 means the request contains incomplete or invalid information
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

      // Send the newly saved dream back to the frontend as JSON
      // 201 means a new resource was successfully created
      // The frontend uses the returned entry to display the dream in the archive
      res.status(201).json({
         message: "Dream successfully added!",
         entry: newEntry
      });

   } catch (error) {
      // Send an error response if the dream could not be saved
      // 500 means something went wrong on the server
      res.status(500).json({
         message: "Could not save your dream.",
         error: error.message
      });
   }
});

// Export the router so it can be connected to the main Express application
module.exports = router;
