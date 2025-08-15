// main.js - Bella Cucina Template (v2.0)
// main.js - Mobile Menu Fixed

document.addEventListener("DOMContentLoaded", function () {
  const navLinks = document.querySelector(".nav-links");
  const menuToggle = document.querySelector(".menu-toggle");
  const icon = menuToggle.querySelector("i");

  if (!navLinks || !menuToggle) {
    console.error("Navigation elements not found");
    return;
  }

  // Toggle mobile menu
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
      icon.classList.remove("fa-bars");
      icon.classList.add("fa-times");
      menuToggle.style.color = "#9C1C26";
    } else {
      icon.classList.remove("fa-times");
      icon.classList.add("fa-bars");
      menuToggle.style.color = "";
    }
  });

  // Close menu when clicking a link
  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      icon.classList.remove("fa-times");
      icon.classList.add("fa-bars");
      menuToggle.style.color = "";
    });
  });

  // Close menu on window resize (if going to desktop)
  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
      navLinks.classList.remove("active");
      icon.classList.remove("fa-times");
      icon.classList.add("fa-bars");
      menuToggle.style.color = "";
    }
  });

  console.log("Mobile menu loaded!");
});
