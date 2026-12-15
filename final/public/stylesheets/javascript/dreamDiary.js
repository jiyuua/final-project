// Find the tutorial overlay and Explore button
var tutorialOverlay = document.getElementById("tutorialOverlay");
var exploreButton = document.getElementById("exploreButton");

// Hide the tutorial when the button is clicked
exploreButton.addEventListener("click", function () {
   tutorialOverlay.classList.add("hidden");
});

// Find the form
var dreamForm = document.getElementById("dreamForm");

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

      // Create the dream title
      var dreamTitle = document.createElement("h2");
      dreamTitle.textContent = result.entry.title;

      // Create the dream description
      var dreamDescription = document.createElement("p");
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

      // Add the new dream to the archive
      var dreamArchive = document.getElementById("dreamArchive");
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
