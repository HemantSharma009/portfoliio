
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// Close menu when clicking a link (mobile)
navLinks.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    navLinks.classList.remove("show");
  }
});

// Fake contact form submit (frontend only)
function handleFormSubmit(event) {
  event.preventDefault();
  const status = document.getElementById("formStatus");
  status.textContent =
    "Thank you for reaching out! This demo form is not connected to a backend yet.";
}
