const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", function () {
  nav.classList.toggle("open");

  if (nav.classList.contains("open")) {
    menuBtn.textContent = "✕";
  } else {
    menuBtn.textContent = "☰";
  }
});

document.querySelectorAll("nav a").forEach(function(link) {
  link.addEventListener("click", function() {
    nav.classList.remove("open");
    menuBtn.textContent = "☰";
  });
});