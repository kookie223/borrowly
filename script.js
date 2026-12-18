
const searchInput = document.querySelector(".search-box input");
const cards = document.querySelectorAll(".card");
const buttons = document.querySelectorAll(".categories button");

let selectedCategory = "all";

function filterCards() {

    const searchValue = searchInput
        ? searchInput.value.toLowerCase()
        : "";

    cards.forEach(function(card) {

        const cardText = card.textContent.toLowerCase();
        const cardCategory = card.dataset.category;

        const matchesSearch = cardText.includes(searchValue);

        const matchesCategory =
            selectedCategory === "all" ||
            cardCategory === selectedCategory;

        if (matchesSearch && matchesCategory) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });
}

if (searchInput) {
    searchInput.addEventListener("input", filterCards);
}

buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        selectedCategory = button.dataset.category;

        buttons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        filterCards();

    });

});
