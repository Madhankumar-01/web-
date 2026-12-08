// Feature 1: Dark / light mode
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  themeBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
});

// Feature 2: Contact form email check
const form = document.getElementById("contactForm");
const emailInput = document.getElementById("email");
const message = document.getElementById("message");

function showMessage(text, type) {
  message.textContent = text;
  message.className = type;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const email = emailInput.value.trim();
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (email === "") {
    showMessage("Error: Email cannot be empty.", "error");
  } else if (!pattern.test(email)) {
    showMessage("Error: Please enter a valid email address.", "error");
  } else {
    showMessage("Email looks good!", "success");
  }
});

// Feature 3: Back to top button
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {
  topBtn.style.display = window.scrollY > 300 ? "block" : "none";
});

topBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
