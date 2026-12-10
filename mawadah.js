
// Get the form and input elements
const messageForm = document.getElementById("messageForm");
const messageInput = document.getElementById("messageInput");
const chatMessages = document.getElementById("chatMessages");

// Send a new message
messageForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const messageText = messageInput.value.trim();

    // Don't send an empty message
    if (messageText === "") {
        return;
    }

    // Create the message container
    const message = document.createElement("div");
    message.classList.add("message", "sent");

    // Create the message text
    const paragraph = document.createElement("p");
    paragraph.textContent = messageText;

    // Create the time
    const time = document.createElement("span");

    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();

    const period = hours >= 12 ? "pm" : "am";

    hours = hours % 12 || 12;
    minutes = String(minutes).padStart(2, "0");

    time.textContent = `${hours}:${minutes}${period}`;

    // Add everything to the message
    message.appendChild(paragraph);
    message.appendChild(time);

    // Display the new message
    chatMessages.appendChild(message);

    // Clear the input
    messageInput.value = "";

});

// Booking details button
function viewBooking() {
    alert("Booking Details\n\nItem: Calculator\nBorrower: Ahmed\nStatus: Booked");
}

// Back button
function goBack() {
    window.history.back();
}
