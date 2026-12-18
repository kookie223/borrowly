// Scale the phone so it fits any window without changing the spacing
const phone = document.getElementById("phone");

function fitPhone() {
  const scale = Math.min(window.innerWidth / 320, window.innerHeight / 646);
  phone.style.zoom = Math.min(scale, 1.3);
}

window.addEventListener("resize", fitPhone);
fitPhone();

// Change these file names to match your teammates' pages
document.getElementById("viewRequests").addEventListener("click", () => {
  window.location.href = "my-requests.html";
});

document.getElementById("backHome").addEventListener("click", (event) => {
  event.preventDefault();
  window.location.href = "home.html";
});