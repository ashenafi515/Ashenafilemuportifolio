

// Select HTML elements
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Open and close menu
menuToggle.addEventListener("click", function() {

    navLinks.classList.toggle("active");

});

// Close menu after clicking a link
const navigationItems = document.querySelectorAll(".nav-links a");

navigationItems.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");

    });

});

// Display current year
document.getElementById("year").textContent =
    new Date().getFullYear();