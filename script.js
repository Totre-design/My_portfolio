
/* =================================
   1. SELECT HTML ELEMENTS
================================= */

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");


/* =================================
   2. MOBILE MENU FUNCTIONALITY
================================= */

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function() {

        // Add or remove the active class
        navLinks.classList.toggle("active");

        // Check whether the menu is open
        const isOpen = navLinks.classList.contains("active");

        // Update accessibility information
        menuToggle.setAttribute("aria-expanded", isOpen);

        // Change the menu icon
        menuToggle.textContent = isOpen ? "✕" : "☰";

        // Update the accessible button label
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });

}


/* =================================
   3. CLOSE MENU AFTER CLICKING LINK
================================= */

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");

        if (menuToggle) {
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );
        }

    });

});


/* =================================
   4. AUTOMATIC COPYRIGHT YEAR
================================= */

const currentYear = document.getElementById("currentYear");

if (currentYear) {

    const year = new Date().getFullYear();

    currentYear.textContent = year;

}


/* =================================
   5. CONSOLE MESSAGE
================================= */

console.log("My portfolio JavaScript is working!");

