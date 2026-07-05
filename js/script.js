
// Sticky shrink header
window.addEventListener("scroll", () => {
  const header = document.getElementById("header");

  if (window.scrollY > 40) {
    header.style.padding = "5px 0";
    header.style.background = "rgba(5, 10, 20, 0.95)";
  } else {
    header.style.padding = "0";
    header.style.background = "rgba(10, 10, 20, 0.8)";
  }
});

// Newsletter submit
document
  .getElementById("newsletterForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Subscribed successfully!");
  });

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});