/* =========================================
   MOBIWASH LOGIN SYSTEM
   ========================================= */

// Login details for testing
const correctUsername = "admin";
const correctPassword = "MobiWash123!";

// Get HTML elements
const loginForm = document.getElementById("login-form");
const usernameInput = document.getElementById("uname");
const passwordInput = document.getElementById("pwd");
const errorModal = document.querySelector(".modal");

// Hide error modal when page loads
if (errorModal) {
    errorModal.style.display = "none";
}


/* =========================================
   1. LOGIN FORM VALIDATION
   ========================================= */

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        // Prevent default form submission
        event.preventDefault();

        // Get username and password
        const username = usernameInput.value.trim();
        const password = passwordInput.value;

        // Check if fields are empty
        if (username === "" || password === "") {
            showModal();
            return;
        }

        // Check login credentials
        if (
            username === correctUsername &&
            password === correctPassword
        ) {

            // Successful login
            window.location.href = "index.html";

        } else {

            // Incorrect login
            showModal();

        }

    });

}


/* =========================================
   2. MODAL MANAGEMENT
   ========================================= */

// Function to display error modal
function showModal() {

    if (errorModal) {
        errorModal.style.display = "block";
    }

}

// Function to hide error modal
function dismissModal() {

    if (errorModal) {
        errorModal.style.display = "none";
    }

    // Clear password field
    if (passwordInput) {
        passwordInput.value = "";
        passwordInput.focus();
    }

}

// Make function available to HTML
window.dismissModal = dismissModal;


/* =========================================
   3. SIDEBAR NAVIGATION
   ========================================= */

// Get sidebar elements
const sidebar = document.querySelector(".nav-sidebar");
const toggleButton = document.querySelector(".btn-toggle-nav");
const sidebarLinks = document.querySelector(".nav-sidebar ul");

// Sidebar state
let sidebarIsOpen = false;


// Set initial sidebar appearance
if (sidebar && sidebarLinks && toggleButton) {

    sidebar.style.width = "50px";

    sidebarLinks.style.opacity = "0";
    sidebarLinks.style.visibility = "hidden";

    sidebarLinks.style.transition = "opacity 0.5s ease";

}


// Function to open and close sidebar
function toggleNav() {

    if (!sidebar || !sidebarLinks || !toggleButton) {
        return;
    }

    // Change sidebar state
    sidebarIsOpen = !sidebarIsOpen;

    if (sidebarIsOpen) {

        // Expand sidebar
        sidebar.style.width = "272px";

        // Show navigation links
        sidebarLinks.style.visibility = "visible";

        // Fade links in
        requestAnimationFrame(function() {
            sidebarLinks.style.opacity = "1";
        });

        // Rotate toggle button 90 degrees
        toggleButton.style.transform = "rotate(90deg)";

    } else {

        // Close sidebar
        sidebar.style.width = "50px";

        // Fade links out
        sidebarLinks.style.opacity = "0";

        // Hide links after animation
        setTimeout(function() {

            if (!sidebarIsOpen) {
                sidebarLinks.style.visibility = "hidden";
            }

        }, 500);

        // Rotate button back
        toggleButton.style.transform = "rotate(0deg)";

    }

}

// Make function available to HTML
window.toggleNav = toggleNav;