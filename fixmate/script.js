
// Get the search form
const searchForm = document.getElementById("searchForm");

// Get the input fields
const serviceInput = document.getElementById("serviceInput");
const locationInput = document.getElementById("locationInput");

// Get the message area
const searchMessage = document.getElementById("searchMessage");

// Handle search form submission
searchForm.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    const service = serviceInput.value.trim();
    const location = locationInput.value.trim();

    // Check whether both fields are filled
    if (service === "" || location === "") {

        searchMessage.textContent =
            "Please enter both the service and your location.";

        return;
    }

    // Display search confirmation
    searchMessage.textContent =
        "Searching for " + service + " services in " + location + "...";

});
