const preLoader = document.querySelector("[data-preloader]");

window.addEventListener("load" , () => {
    preLoader.classList.add('remove')
});

// add event on multiple elements
const addEventOnElements = function(elements , eventType, callback)  {
 for(let i = 0 ;  i < elements.length ; i++) {
    elements[i].addEventListener(eventType, callback)
 }
}

// Navbar toggler for the mobile 
const navbar = document.querySelector("[data-navbar]");
const navTogglers = document.querySelectorAll("[data-nav-toggler]");
const overlay = document.querySelector("[data-overlay ]");

const toggleNav = function() {
    navbar.classList.toggle("active");
    overlay.classList.toggle("active");
    document.body.classList.toggle("nav-active");
}

addEventOnElements(navTogglers, "click" , toggleNav);

// make the header sticky when we scroll
const header = document.querySelector("[data-header]");
window.addEventListener("scroll" , function() {
    header.classList(window.screenY > 100 ? "add" : "remove")("active");
})
 