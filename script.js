
// ==============================
// DARK / LIGHT MODE
// ==============================

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        themeBtn.textContent = "☀️";

        localStorage.setItem("theme", "dark");

    } else {

        themeBtn.textContent = "🌙";

        localStorage.setItem("theme", "light");

    }

});


// Load saved theme

if (localStorage.getItem("theme") === "dark") {

    document.body.classList.add("dark");

    themeBtn.textContent = "☀️";

}


// ==============================
// MOBILE MENU
// ==============================

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");


menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {

        menuBtn.textContent = "✕";

    } else {

        menuBtn.textContent = "☰";

    }

});


// Close mobile menu

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuBtn.textContent = "☰";

    });

});


// ==============================
// CONTACT FORM
// ==============================

const contactForm = document.getElementById("contactForm");


contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    const email = document.getElementById("email").value;

    const projectType =
        document.getElementById("projectType").value;

    const message =
        document.getElementById("message").value;


    /*
        Replace this number with your own WhatsApp number.

        Example:
        923001234567

        Don't add + or spaces.
    */

    const whatsappNumber = "923001234567";


    const text =
        `Hello Awais!%0A%0A` +
        `Name: ${name}%0A` +
        `Email: ${email}%0A` +
        `Project: ${projectType}%0A%0A` +
        `Message: ${message}`;


    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${text}`;


    window.open(whatsappURL, "_blank");


    contactForm.reset();

});


// ==============================
// SCROLL ANIMATION
// ==============================

const sections = document.querySelectorAll(".section");


const observer = new IntersectionObserver(
    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";

                entry.target.style.transform =
                    "translateY(0)";

            }

        });

    },
    {
        threshold: 0.08
    }
);


sections.forEach(section => {

    section.style.opacity = "0";

    section.style.transform = "translateY(25px)";

    section.style.transition =
        "opacity 0.7s ease, transform 0.7s ease";

    observer.observe(section);

});

