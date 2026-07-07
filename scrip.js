const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar");

    if(window.scrollY > 50){
        navbar.style.background = "#0d3b66";
    }else{
        navbar.style.background = "rgba(255,255,255,.08)";
    }
});

const form = document.querySelector("form");

form.addEventListener("submit", function(e){
    e.preventDefault();
    alert("Thank you! Your message has been received.");
    form.reset();
});