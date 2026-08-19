
// Navbar Scroll 


const navbar = document.querySelector(".my-nav");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

});



// Hamburger Menu


const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});



// Active Nav Link (underline current page)


const navAnchors = document.querySelectorAll(".nav-links a");
const currentPage = window.location.pathname.split("/").pop() || "home.html";

navAnchors.forEach((link) => {

    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
        link.classList.add("active");
    }

});



