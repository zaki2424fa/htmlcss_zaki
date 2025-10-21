const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

hamburger.addEventListener("click", () => {
    // Toggle class 'active' pada hamburger dan menu navigasi
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
});

// Menutup menu saat link di klik (berguna untuk navigasi di halaman yang sama)
navLinks.forEach(link => link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
}));