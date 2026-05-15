const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");

if (menuToggle && header) {
    menuToggle.addEventListener("click", () => {
        header.classList.toggle("nav-open");
    });
}

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
        }
    });
});

const fadeUpElements = document.querySelectorAll(".fade-up");
fadeUpElements.forEach((el) => observer.observe(el));

const fadeSectionElements = document.querySelectorAll(".fade-section");
fadeSectionElements.forEach((el) => observer.observe(el));

const heroTitle = document.querySelector(".hero-title");
const heroSubtitle = document.querySelector(".hero-subtitle");
const heroButtons = document.querySelector(".hero-buttons");

setTimeout(() => {
    if (heroSubtitle) heroSubtitle.classList.add("is-visible");
}, 100);

setTimeout(() => {
    if (heroTitle) heroTitle.classList.add("is-visible");
}, 300);

setTimeout(() => {
    if (heroButtons) heroButtons.classList.add("is-visible");
}, 500);