// =========================
// TYPING ANIMATION
// =========================

var typed = new Typed("#typing", {
  strings: [
    "Full Stack Web Developer",
    "Java Developer",
    "React Developer",
    "JavaScript Enthusiast",
    "Problem Solver",
  ],
  typeSpeed: 80,
  backSpeed: 50,
  backDelay: 1500,
  loop: true,
});

// =========================
// AOS ANIMATION
// =========================

AOS.init({
  duration: 1000,
  once: true,
});

// =========================
// MOBILE MENU
// =========================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");

  if (navLinks.classList.contains("active")) {
    menuBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
  } else {
    menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
  }
});

// =========================
// CLOSE MENU AFTER CLICK
// =========================

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");

    menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
  });
});

// =========================
// ACTIVE NAVIGATION LINK
// =========================

const sections = document.querySelectorAll("section");

const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 150;

    const sectionHeight = section.clientHeight;

    if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  navItems.forEach((link) => {
    link.classList.remove("active-link");

    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active-link");
    }
  });
});

// =========================
// SCROLL TO TOP BUTTON
// =========================

const scrollBtn = document.createElement("button");

scrollBtn.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';

scrollBtn.classList.add("scroll-top");

document.body.appendChild(scrollBtn);

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollBtn.classList.add("show");
  } else {
    scrollBtn.classList.remove("show");
  }
});

scrollBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// =========================
// CONTACT FORM
// =========================

const form = document.querySelector(".contact-form");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  alert("Thank you for contacting me! I will get back to you soon.");

  form.reset();
});

// =========================
// IMAGE HOVER EFFECT
// =========================

const profileImage = document.querySelector(".hero-image img");

profileImage.addEventListener("mousemove", () => {
  profileImage.style.transform = "scale(1.05) rotate(2deg)";
});

profileImage.addEventListener("mouseleave", () => {
  profileImage.style.transform = "scale(1) rotate(0deg)";
});

// =========================
// PROJECT CARD ANIMATION
// =========================

const cards = document.querySelectorAll(".project-card");

cards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-12px)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0)";
  });
});

// =========================
// LOADING ANIMATION
// =========================

window.addEventListener("load", () => {
  document.body.classList.add("loaded");
});

console.log("Rahul Portfolio Loaded Successfully 🚀");
