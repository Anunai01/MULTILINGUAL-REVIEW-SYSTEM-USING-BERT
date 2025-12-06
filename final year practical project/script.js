// Mobile menu toggle
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn.addEventListener("click", () => {
  mobileMenu.style.display =
    mobileMenu.style.display === "flex" ? "none" : "flex";
});

// Alert button
const alertBtn = document.getElementById("alertBtn");
alertBtn.addEventListener("click", () => {
  alert("Hello! This button is working 🎉");
});

// Simple form handler
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault(); // stop page reload
  formStatus.textContent = "Thanks! Your message has been received.";
  contactForm.reset();
});
