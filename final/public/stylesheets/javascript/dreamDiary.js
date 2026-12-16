// Find the tutorial overlay and Explore button
var tutorialOverlay = document.getElementById("tutorialOverlay");
var exploreButton = document.getElementById("exploreButton");

// Hide the tutorial when the button is clicked
exploreButton.addEventListener("click", function () {
   tutorialOverlay.classList.add("hidden");
});

// Find the form
var dreamForm = document.getElementById("dreamForm");
var dreamArchive = document.getElementById("dreamArchive");

// Listen for form submission
dreamForm.addEventListener("submit", async function (event) {
   // Stop the page from refreshing
   event.preventDefault();

   // Get the information entered in the form
   var formData = new FormData(dreamForm);

   // Organize the dream information
   var newDream = {
      title: formData.get("title"),
      description: formData.get("description"),
      mood: formData.get("mood"),
      category: formData.get("category"),
   };

   try {
      // Send the dream to the API
      var response = await fetch("/entries", {
         method: "POST",
         headers: {
            "Content-Type": "application/json",
         },
         body: JSON.stringify(newDream),
      });

      // Check if the request was successful
      var result = await response.json();

      if (!response.ok) {
         throw new Error(result.message);
      }

      // Remove the empty archive message
      var emptyMessage = document.getElementById("emptyMessage");

      if (emptyMessage) {
         emptyMessage.remove();
      }

      // Create a new dream entry
      var dreamEntry = document.createElement("div");
      dreamEntry.classList.add("dream-entry");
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

      // // Create the mood
      // var dreamMood = document.createElement("p");
      // dreamMood.textContent = "Mood: " + result.entry.mood;

      // // Create the category
      // var dreamCategory = document.createElement("p");
      // dreamCategory.textContent = "Category: " + result.entry.category;

      // Create the mood and category container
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

      dreamEntry.dataset.mood = result.entry.mood;
      dreamEntry.dataset.category = result.entry.category;

      // Add all the information to the dream entry
      dreamEntry.appendChild(dreamTitle);
      dreamEntry.appendChild(dreamDescription);
      dreamEntry.appendChild(filterContainer);

      // shooting star popup
      popupOpen();

      // Add the new dream to the archive
      dreamArchive.prepend(dreamEntry);

      // Clear the form
      dreamForm.reset();
   } catch (error) {
      // Display an error message
      document.getElementById("formMessage").textContent =
         "Something went wrong: " + error.message;
   }
});

// dream filter
var moodFilter = document.getElementById("moodFilter");
var categoryFilter = document.getElementById("categoryFilter");
var resetFilters = document.getElementById("resetFilters");

resetFilters.addEventListener("click", function () {
   moodFilter.value = "";
   categoryFilter.value = "";
   filterDreams();
});

function filterDreams() {
   var selectedMood = moodFilter.value;
   var selectedCategory = categoryFilter.value;
   var entries = document.querySelectorAll("#dreamArchive .dream-entry");

   entries.forEach(function (entry) {
      var moodMatches = selectedMood === "" || entry.dataset.mood === selectedMood;
      var categoryMatches =
         selectedCategory === "" || entry.dataset.category === selectedCategory;

      entry.hidden = !(moodMatches && categoryMatches);
   });
}

moodFilter.addEventListener("change", filterDreams);
categoryFilter.addEventListener("change", filterDreams);

var dreamDetailDialog = document.getElementById("dreamDetailDialog");

// open up selected entry
function openDreamDetails(entry) {
   document.getElementById("dreamDetailTitle").textContent =
      entry.querySelector("h2").textContent;
   document.getElementById("dreamDetailDescription").textContent =
      entry.querySelector(".dream-description").textContent;
   document.getElementById("dreamDetailMood").textContent = entry.dataset.mood;
   document.getElementById("dreamDetailCategory").textContent = entry.dataset.category;

   dreamDetailDialog.showModal();
}

dreamArchive.addEventListener("click", function (event) {
   var entry = event.target.closest(".dream-entry");

   if (entry) {
      openDreamDetails(entry);
   }
});

dreamArchive.addEventListener("keydown", function (event) {
   if (event.key !== "Enter" && event.key !== " ") {
      return;
   }

   var entry = event.target.closest(".dream-entry");

   if (!entry || event.target !== entry) {
      return;
   }

   event.preventDefault();
   openDreamDetails(entry);
});

document.getElementById("closeDreamDetail").addEventListener("click", function () {
   dreamDetailDialog.close();
});

// RANDOM DREAM OF THE DAY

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
      randomDreamDisplay.textContent = "No dreams available to discover!";
      randomDreamDisplay.hidden = false;
      return;
   }

   // Pick a random dream from the visible entries
   var randomIndex = Math.floor(Math.random() * visibleDreams.length);
   var selectedDream = visibleDreams[randomIndex];

   // Get the title and description of the selected dream
   var dreamTitle = selectedDream.querySelector("h2").textContent;
   var dreamDescription = selectedDream.querySelector("p").textContent;
   var dreamMood = selectedDream.dataset.mood;
   var dreamCategory = selectedDream.dataset.category;

   // Clear the previous random dream
   randomDreamDisplay.innerHTML = "";

   // Create the title
   var title = document.createElement("h3");
   title.textContent = dreamTitle;

   // Create the description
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

   // Add the dream information to the display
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

// BACKGROUND MUSIC
var backgroundMusic = document.getElementById("backgroundMusic");
var musicButton = document.getElementById("musicButton");

// Play or pause the background music
musicButton.addEventListener("click", function () {
   if (backgroundMusic.paused) {
      backgroundMusic.play();
      musicButton.textContent = "♫ Music On";
   } else {
      backgroundMusic.pause();
      musicButton.textContent = "♫ Play Music";
   }
});

// shooting star loading popup
var popupTimer;

function popupOpen() {
   var popup = document.getElementById("loadingPopup");

   // reset any previous timer
   window.clearTimeout(popupTimer);
   // change popup visibility
   popup.hidden = false;

   // timer is 1.8 secs
   popupTimer = window.setTimeout(popupClose, 1800);
}

function popupClose() {
   window.clearTimeout(popupTimer);
   document.getElementById("loadingPopup").hidden = true;
}
