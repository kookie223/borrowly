const messageForm = document.getElementById("messageForm");
const messageInput = document.getElementById("messageInput");
const chatMessages = document.getElementById("chatMessages");

messageForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const messageText = messageInput.value.trim();

    if (messageText === "") {
        return;
    }

    const message = document.createElement("div");
    message.classList.add("message", "sent");

    const paragraph = document.createElement("p");
    paragraph.textContent = messageText;

    const time = document.createElement("span");

    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();

    const period = hours >= 12 ? "pm" : "am";

    hours = hours % 12 || 12;
    minutes = String(minutes).padStart(2, "0");

    time.textContent = `${hours}:${minutes}${period}`;

    message.appendChild(paragraph);
    message.appendChild(time);

    chatMessages.appendChild(message);

    messageInput.value = "";

});

function viewBooking() {
    alert("Booking Details\n\nItem: Calculator\nBorrower: Ahmed\nStatus: Booked");
}

function goBack() {
    window.history.back();
}
