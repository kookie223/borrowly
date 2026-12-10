const acceptButton = document.querySelector(".accept-btn");

if (acceptButton) {
    acceptButton.addEventListener("click", function() {
        alert("You have successfully accepted Mariam's request!");
    });
}

// Decline Request Button
const declineButton = document.querySelector(".decline-btn");

if (declineButton) {
    declineButton.addEventListener("click", function() {
        alert("You have declined this request.");
    });
}

// View Offer Button
const viewOfferButton = document.querySelector(".view-offer-btn");

if (viewOfferButton) {
    viewOfferButton.addEventListener("click", function() {
        alert("You are viewing the available offers!");
    });
}

// Homepage Search Function

const searchButton = document.querySelector(".search-box button");
const searchInput = document.querySelector(".search-box input");

if (searchButton && searchInput) {

    searchButton.addEventListener("click", function() {

        const searchText = searchInput.value.toLowerCase().trim();
        const requestCards = document.querySelectorAll(".request-card");

        if (searchText === "") {
            alert("Please type something to search!");
            return;
        }

        let found = 0;

        requestCards.forEach(function(card) {

            const cardText = card.textContent.toLowerCase();

            if (cardText.includes(searchText)) {
                card.style.display = "flex";
                found++;
            } else {
                card.style.display = "none";
            }

        });

        if (found === 0) {
            alert("No matching requests found!");
        } else {
            alert(found + " matching request(s) found!");
        }

    });

}

// Browse Categories Function

const categories = document.querySelectorAll(".category");

categories.forEach(function(category) {

    category.addEventListener("click", function() {

        const categoryName = category.textContent.trim();

        alert("You selected the " + categoryName + " category!");

    });

});

// BORROWLY Interactive Map

const mapElement = document.getElementById("borrowly-map");

if (mapElement && typeof L !== "undefined") {

    // Create map centered on Cairo
    const map = L.map("borrowly-map").setView([30.0444, 31.2357], 13);

  

// Connect Esri World Street Map

L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
    {
        attribution: "Tiles &copy; Esri and its contributors",
        maxZoom: 19
    }
).addTo(map);



    // Calculator request location (demo)
    const calculatorMarker = L.marker([30.0500, 31.2400]).addTo(map);

    calculatorMarker.bindPopup(
        "<b>Need a Calculator</b><br>1.2 km away"
    );

    // Drill request location (demo)
    const drillMarker = L.marker([30.0380, 31.2300]).addTo(map);

    drillMarker.bindPopup(
        "<b>Need a Drill</b><br>1.5 km away"
    );

}