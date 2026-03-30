const menu = document.querySelector('#mobile-menu');
const menuLinks = document.querySelector('.navbar__menu');
const menuButton = document.querySelector(".navbar__toggle");

/* Mobile menu toggle */
menu.addEventListener('click', function() {
  menu.classList.toggle('is-active');
  menuLinks.classList.toggle('active');
});

/* Close menu when clicking outside */
document.addEventListener("click", function (event) {
  if (
    menuLinks &&
    menu &&
    !menuLinks.contains(event.target) &&
    !menu.contains(event.target)
  ) {
    menu.classList.remove("is-active");
    menuLinks.classList.remove("active");
  }
});

/* Get sections and navbar links */
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar__links");

/* Section glow on scroll */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active-section");
    }
  });
}, {
  threshold: 0.4
});

sections.forEach(section => {
  observer.observe(section);
});

/* Navbar highlight on scroll */
window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;

    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});