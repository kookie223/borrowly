const form = document.getElementById("request-form");
const photoInput = document.getElementById("photo");
const preview = document.getElementById("photo-preview");
const photoContent = document.getElementById("photo-content");
const message = document.getElementById("message");

// Show a preview of the chosen photo
photoInput.addEventListener("change", () => {
  const file = photoInput.files[0];
  if (!file) return;
  preview.src = URL.createObjectURL(file);
  preview.hidden = false;
  photoContent.hidden = true;
});

// Show/hide the date placeholder
form.querySelectorAll('input[type="date"]').forEach((input) => {
  const sync = () => input.classList.toggle("filled", !!input.value);
  input.addEventListener("input", sync);
  input.addEventListener("change", sync);
  input.addEventListener("focus", sync);
  input.addEventListener("blur", sync);
});

// Validate and "post" the request
form.addEventListener("submit", (e) => {
  e.preventDefault();
  message.className = "message";

  let firstInvalid = null;
  form.querySelectorAll("[required]").forEach((input) => {
    const field = input.closest(".field");
    const empty = !input.value.trim();
    field.classList.toggle("invalid", empty);
    if (empty && !firstInvalid) firstInvalid = input;
  });

  if (firstInvalid) {
    message.textContent = "Please fill in the highlighted fields.";
    firstInvalid.focus();
    return;
  }

  const from = document.getElementById("from").value;
  const until = document.getElementById("until").value;
  if (until < from) {
    message.textContent = "“Needed until” must be after “Needed from”.";
    return;
  }

  message.classList.add("success");
  message.textContent = "Your request has been posted.";
  form.reset();
  form.querySelectorAll('input[type="date"]').forEach((i) => i.classList.remove("filled"));
  preview.hidden = true;
  photoContent.hidden = false;
});
