
// GET ALL THE STARS
const stars = document.querySelectorAll(".star");

// GET THE REVIEW INPUT
const reviewText = document.getElementById("reviewText");

// GET THE SUBMIT BUTTON
const submitButton = document.getElementById("submitReview");

// GET THE MESSAGE AREA
const message = document.getElementById("message");

// STORE THE SELECTED RATING
let selectedRating = 0;


// STAR RATING FUNCTION
stars.forEach((star) => {

    star.addEventListener("click", function () {

        // GET THE NUMBER OF THE CLICKED STAR
        selectedRating = Number(this.dataset.rating);

        // COLOR THE SELECTED STARS
        stars.forEach((item) => {

            const rating = Number(item.dataset.rating);

            if (rating <= selectedRating) {
                item.classList.add("active");
            } else {
                item.classList.remove("active");
            }

        });

    });

});


// SUBMIT REVIEW FUNCTION
submitButton.addEventListener("click", function () {

    const review = reviewText.value.trim();

    // CHECK IF A RATING WAS SELECTED
    if (selectedRating === 0) {
        message.style.color = "#a32626";
        message.textContent = "Please select a star rating!";
        return;
    }

    // CHECK IF THE REVIEW IS EMPTY
    if (review === "") {
        message.style.color = "#a32626";
        message.textContent = "Please write a review first!";
        return;
    }

    // CREATE THE REVIEW OBJECT
    const newReview = {
        rating: selectedRating,
        comment: review,
        date: new Date().toLocaleDateString()
    };

    // SAVE THE REVIEW IN THE BROWSER
    let savedReviews = JSON.parse(
        localStorage.getItem("calculatorReviews") || "[]"
    );

    savedReviews.push(newReview);

    localStorage.setItem(
        "calculatorReviews",
        JSON.stringify(savedReviews)
    );

    // SHOW SUCCESS MESSAGE
    message.style.color = "#203e36";
    message.textContent = "Thank you! Your review was submitted successfully.";

    // CLEAR THE TEXT BOX
    reviewText.value = "";

    // RESET THE STARS
    selectedRating = 0;

    stars.forEach((star) => {
        star.classList.remove("active");
    });

});


// BACK BUTTON FUNCTION
function goBack() {

    if (window.history.length > 1) {
        window.history.back();
    } else {
        message.textContent = "You are already on the first page.";
    }

}
