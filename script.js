/* =========================================================
   AI PORTFOLIO - SCRIPT
========================================================= */


/* =========================================================
   SMOOTH NAVIGATION
========================================================= */

document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", function (e) {

        e.preventDefault();

        const targetId = this.getAttribute("href");

        const target = document.querySelector(targetId);

        if (target) {

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


/* =========================================================
   ACTIVE NAVIGATION LINK
========================================================= */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

function updateActiveNavigation() {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {

            currentSection = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === "#" + currentSection
        ) {

            link.classList.add("active");

        }

    });

}

window.addEventListener("scroll", updateActiveNavigation);

updateActiveNavigation();


/* =========================================================
   HEADER SHADOW
========================================================= */

const header = document.querySelector("header");

function updateHeader() {

    if (!header) return;

    if (window.scrollY > 50) {

        header.style.boxShadow =
            "0 10px 25px rgba(0, 0, 0, 0.35)";

    } else {

        header.style.boxShadow =
            "0 3px 15px rgba(0, 0, 0, 0.25)";

    }

}

window.addEventListener("scroll", updateHeader);

updateHeader();


/* =========================================================
   SCROLL TO TOP
========================================================= */

const scrollTopButton = document.getElementById("scrollTop");

if (scrollTopButton) {

    function updateScrollButton() {

        if (window.scrollY > 400) {

            scrollTopButton.classList.add("show");

        } else {

            scrollTopButton.classList.remove("show");

        }

    }

    window.addEventListener(
        "scroll",
        updateScrollButton
    );

    scrollTopButton.addEventListener(
        "click",
        () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }
    );

    updateScrollButton();

}


/* =========================================================
   REVEAL ANIMATION
========================================================= */

const revealElements = document.querySelectorAll(
    ".skill-card, .project-card, .experience-card, .education-card, .contact-card"
);

function revealOnScroll() {

    const windowHeight = window.innerHeight;

    revealElements.forEach(element => {

        const elementTop =
            element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 80) {

            element.classList.add("show");

        }

    });

}

window.addEventListener(
    "scroll",
    revealOnScroll
);

revealOnScroll();


/* =========================================================
   PAGE LOADING
========================================================= */

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});


/* =========================================================
   CURRENT YEAR
========================================================= */

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent =
        new Date().getFullYear();

}


/* =========================================================
   RESUME LINK
========================================================= */

const resumeLink =
    document.querySelector('a[href="resume.pdf"]');

if (resumeLink) {

    resumeLink.addEventListener("click", () => {

        console.log("Opening resume...");

    });

}


/* =========================================================
   PROJECT IMAGE ERROR HANDLING
========================================================= */

document.querySelectorAll(".project-card img").forEach(image => {

    image.addEventListener("error", () => {

        console.warn(
            "Project image could not be loaded:",
            image.getAttribute("src")
        );

    });

});


/* =========================================================
   WELCOME MESSAGE
========================================================= */

console.log(
    "Priyanshu Saini Portfolio loaded successfully."
);


/* =========================================================
   OPTIONAL RIGHT-CLICK PROTECTION
========================================================= */

/*
document.addEventListener("contextmenu", event => {

    event.preventDefault();

});
*/