// ==========================================
// TUTORIAL OVERLAY
// ==========================================


// Find the tutorial overlay and Explore button in index.hbs
var tutorialOverlay = document.getElementById("tutorialOverlay");
var exploreButton = document.getElementById("exploreButton");

// Listen for a click on the Explore button
exploreButton.addEventListener("click", function () {
   // Hide the tutorial until the button is clicked
   tutorialOverlay.classList.add("hidden");
});

// ==========================================
// DREAM SUBMISSION
// ==========================================

//  Find the dream form and the container where dream entries are displayed
var dreamForm = document.getElementById("dreamForm");
var dreamArchive = document.getElementById("dreamArchive");

// Listen for when a user submits the dream form
dreamForm.addEventListener("submit", async function (event) {

   // Stop the page from refreshing after form submission
   event.preventDefault();

   // FormData collects the values entered into the form
   var formData = new FormData(dreamForm);

   // Create an object containing the information entered by the user
   var newDream = {
      title: formData.get("title"),
      description: formData.get("description"),
      mood: formData.get("mood"),
      category: formData.get("category"),
   };

   try {
      // Send the dream to the API using a POST request
      var response = await fetch("/entries", {
         method: "POST",
         headers: {
            "Content-Type": "application/json",
         },
         // Convert the dream object into JSON so it can be sent to the server
         body: JSON.stringify(newDream),
      });

      // Wait for the server response and convert it from JSON into a JavaScript object
      var result = await response.json();

      // Check if the server returned an unsuccessful response
      if (!response.ok) {
         throw new Error(result.message);
      }

      // Find and remove the empty archive message when the first dream is submitted
      var emptyMessage = document.getElementById("emptyMessage");

      // Only remove the message if it exists
      if (emptyMessage) {
         emptyMessage.remove();
      }

      // Create a new dream entry for the submitted dream
      var dreamEntry = document.createElement("div");
      dreamEntry.classList.add("dream-entry");
      // Add accessibility attributes so the dream can be opened using a mouse or keyboard
      dreamEntry.setAttribute("role", "button");
      dreamEntry.setAttribute("tabindex", "0");
      dreamEntry.setAttribute("aria-haspopup", "dialog");

      // Create the dream title
      var dreamTitle = document.createElement("h2");
      dreamTitle.textContent = result.entry.title;

      // Create the dream description
      var dreamDescription = document.createElement("p");
      dreamDescription.classList.add("dream-description");
      dreamDescription.textContent = result.entry.description;

      // Create a container to group the dream's mood and category
      var filterContainer = document.createElement("div");
      filterContainer.classList.add("filter-container");

      // Create the mood
      var dreamMood = document.createElement("p");
      dreamMood.textContent = "Mood: " + result.entry.mood;

      // Create the category
      var dreamCategory = document.createElement("p");
      dreamCategory.textContent = "Category: " + result.entry.category;

      // Add mood and category to their container
      filterContainer.appendChild(dreamMood);
      filterContainer.appendChild(dreamCategory);

      // Store the mood and category as data attributes on the dream entry
      // These values are used later by the filter function
      dreamEntry.dataset.mood = result.entry.mood;
      dreamEntry.dataset.category = result.entry.category;

      // Add all the information to the dream entry
      dreamEntry.appendChild(dreamTitle);
      dreamEntry.appendChild(filterContainer);
      dreamEntry.appendChild(dreamDescription);

      // Show the shooting star popup to confirm that the dream was saved
      popupOpen();

      // Add the new dream to the beginning of the archive
      dreamArchive.prepend(dreamEntry);

      // Apply the selected filters to the new entry as well
      filterDreams();

      // Clear all the form fields after a successful submission
      dreamForm.reset();

   } catch (error) {
      // Display an error message if the dream could not be submitted
      document.getElementById("formMessage").textContent =
         "Something went wrong: " + error.message;
   }
});

// ==========================================
// DREAM ARCHIVE FILTERS
// ==========================================

// Find the mood filter, category filter and reset button
var moodFilter = document.getElementById("moodFilter");
var categoryFilter = document.getElementById("categoryFilter");
var resetFilters = document.getElementById("resetFilters");


// Listen for a click on the Reset button
resetFilters.addEventListener("click", function () {
   moodFilter.value = "";
   categoryFilter.value = "";

   // Run the filter function again to show all dream entries
   filterDreams();
});

// Function that filters the dream entries based on the selected mood and category
function filterDreams() {

   // Get the currently selected mood and category
   var selectedMood = moodFilter.value;
   var selectedCategory = categoryFilter.value;

   // Find all dream entries inside the archive
   var entries = document.querySelectorAll("#dreamArchive .dream-entry");

   // Go through each dream entry and check if it matches the selected filters
   entries.forEach(function (entry) {

      // Check if the dream matches the selected mood
      // If no mood is selected, all moods are allowed
      var moodMatches = selectedMood === "" || entry.dataset.mood === selectedMood;

      // Check if the dream matches the selected category
      // If no category is selected, all categories are allowed
      var categoryMatches =
         selectedCategory === "" || entry.dataset.category === selectedCategory;

      // Hide the dream if it does not match both selected filters
      entry.hidden = !(moodMatches && categoryMatches);
   });
}
// Run the filter function whenever either dropdown menu changes
moodFilter.addEventListener("change", filterDreams);
categoryFilter.addEventListener("change", filterDreams);

// ==========================================
// DREAM DETAILS DIALOG
// ==========================================

// Find the dialog used to display individual dream entries
var dreamDetailDialog = document.getElementById("dreamDetailDialog");

// Function that displays the information of a selected dream inside the dialog / full screen
function openDreamDetails(entry) {
   // Find the matching elements in the dialog and insert the selected dream's information
   document.getElementById("dreamDetailTitle").textContent =
      entry.querySelector("h2").textContent;

   document.getElementById("dreamDetailDescription").textContent =
      entry.querySelector(".dream-description").textContent;

   document.getElementById("dreamDetailMood").textContent = entry.dataset.mood;
   document.getElementById("dreamDetailCategory").textContent = entry.dataset.category;

   // Open the dialog as a modal window
   dreamDetailDialog.showModal();
}

// Listen for clicks on the dream archive
dreamArchive.addEventListener("click", function (event) {

   // Find the dream entry that was clicked, including when a child element was clicked
   var entry = event.target.closest(".dream-entry");

   // Only open the details if the click happened inside a dream entry
   if (entry) {
      openDreamDetails(entry);
   }
});

// Allow users to open dream entries using the keyboard
dreamArchive.addEventListener("keydown", function (event) {
   // Only respond when the user presses Enter or Space
   if (event.key !== "Enter" && event.key !== " ") {
      return;
   }

   // Find the dream entry that received the keyboard interaction
   var entry = event.target.closest(".dream-entry");

   // Make sure the entry exists and that the keyboard focus is on the entry itself
   if (!entry || event.target !== entry) {
      return;
   }

   // Prevent the Space key from scrolling the page
   event.preventDefault();

   // Open the selected dream's details
   openDreamDetails(entry);
});

// Find the close button and close the dialog when it is clicked
document.getElementById("closeDreamDetail").addEventListener("click", function () {
   dreamDetailDialog.close();
});

// ==========================================
// RANDOM DREAM OF THE DAY
// ==========================================

// Find the random dream button and display area
var randomDreamButton = document.getElementById("randomDreamButton");
var randomDreamDisplay = document.getElementById("randomDreamDisplay");

// Listen for a click on the random dream button
randomDreamButton.addEventListener("click", function () {
   // Get all dream entries that are currently visible
   var visibleDreams = document.querySelectorAll(
      "#dreamArchive .dream-entry:not([hidden])",
   );

   // Check if there are any dreams to display
   if (visibleDreams.length === 0) {

      // Display a message if no dreams are available
      randomDreamDisplay.textContent = "No dreams available to discover!";
      randomDreamDisplay.hidden = false;

      // Stop the function because there are no dreams to select
      return;
   }

   // Pick a random dream from the visible entries
   // Math.floor rounds the number down to select a valid array position
   var randomIndex = Math.floor(Math.random() * visibleDreams.length);
   // Use the random number to select a dream from the visible entries
   var selectedDream = visibleDreams[randomIndex];

   // Get the title, description, mood and category of the selected dream
   var dreamTitle = selectedDream.querySelector("h2").textContent;
   var dreamDescription = selectedDream.querySelector("p").textContent;
   var dreamMood = selectedDream.dataset.mood;
   var dreamCategory = selectedDream.dataset.category;

   // Clear the previous random dream before displaying a new one
   randomDreamDisplay.innerHTML = "";

   // Create the title
   var title = document.createElement("h3");
   title.textContent = dreamTitle;

   // Create the selected dream description
   var description = document.createElement("p");
   description.textContent = dreamDescription;

   // Create the mood and category container
   var filterContainer = document.createElement("div");
   filterContainer.classList.add("filter-container");

   // Create the mood
   var mood = document.createElement("p");
   mood.textContent = "Mood: " + dreamMood;

   // Create the category
   var category = document.createElement("p");
   category.textContent = "Category: " + dreamCategory;

   // Add mood and category to their container
   filterContainer.appendChild(mood);
   filterContainer.appendChild(category);

   // Add all the selected dream information to the randomizer display
   randomDreamDisplay.appendChild(title);
   randomDreamDisplay.appendChild(filterContainer);
   randomDreamDisplay.appendChild(description);

   // Show the selected dream with an animation
   randomDreamDisplay.hidden = false;

   // Restart the animation each time the button is clicked
   randomDreamDisplay.classList.remove("show-dream");
   void randomDreamDisplay.offsetWidth;
   randomDreamDisplay.classList.add("show-dream");
});


// ==========================================
// BACKGROUND MUSIC
// ==========================================


// Find the audio element and the music control button in index.hbs
var backgroundMusic = document.getElementById("backgroundMusic");
var musicButton = document.getElementById("musicButton");

// Listen for clicks on the music button
musicButton.addEventListener("click", function () {

   // Check if the music is currently paused
   if (backgroundMusic.paused) {
      // Play the background music and update the button text
      backgroundMusic.play();
      musicButton.textContent = "♫ Music On";

   } else {

      // Pause the background music and update the button text
      backgroundMusic.pause();
      musicButton.textContent = "♫ Play Music";
   }
});

// ==========================================
// SHOOTING STAR SUCCESS POPUP
// ==========================================


// Variable used to keep track of the popup timer
var popupTimer;

// Function that displays the success popup after a dream is submitted
function popupOpen() {
   // Find the popup element in index.hbs
   var popup = document.getElementById("loadingPopup");

   // Clear any previous timer to prevent multiple timers from running
   window.clearTimeout(popupTimer);

   // Make the popup visible
   popup.hidden = false;

   // Start a timer that automatically closes the popup after 1.8 seconds
   popupTimer = window.setTimeout(popupClose, 1800);
}

// Function that hides the success popup
function popupClose() {
   // Clear the timer
   window.clearTimeout(popupTimer);
   // Hide the popup after the timer finishes
   document.getElementById("loadingPopup").hidden = true;
}
