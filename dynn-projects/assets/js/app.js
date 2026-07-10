/* ==========================================================
   DYNN PROJECTS
   app.js
   Application Entry Point
========================================================== */

document.addEventListener("DOMContentLoaded", () => {

    initializeApp();

});

/* ==========================================================
   APP INITIALIZATION
========================================================== */

function initializeApp() {

    initializeLoader();

    initializeAOS();

    initializeParticles();

    initializeCursorGlow();

    initializeScrollTop();

    initializeSmoothScrolling();

    initializeCounters();

    initializeCurrentYear();

}

/* ==========================================================
   LOADER
========================================================== */

function initializeLoader() {

    const loader = document.getElementById("loader");

    window.addEventListener("load", () => {

        if (!loader) return;

        loader.style.opacity = "0";

        loader.style.pointerEvents = "none";

        setTimeout(() => {

            loader.remove();

        }, 600);

    });

}

/* ==========================================================
   AOS
========================================================== */

function initializeAOS() {

    if (typeof AOS !== "undefined") {

        AOS.init({

            duration: 900,

            once: true,

            easing: "ease-out-cubic",

            offset: 80

        });

    }

}

/* ==========================================================
   PARTICLES
========================================================== */

function initializeParticles() {

    if (typeof particlesJS === "undefined") return;

    particlesJS("particles-js", {

        particles: {

            number: {

                value: 45

            },

            color: {

                value: "#00E5FF"

            },

            shape: {

                type: "circle"

            },

            opacity: {

                value: 0.25

            },

            size: {

                value: 3

            },

            line_linked: {

                enable: true,

                distance: 150,

                color: "#00E5FF",

                opacity: 0.15,

                width: 1

            },

            move: {

                enable: true,

                speed: 1.8

            }

        },

        interactivity: {

            events: {

                onhover: {

                    enable: true,

                    mode: "grab"

                }

            }

        }

    });

}

/* ==========================================================
   CURSOR GLOW
========================================================== */

function initializeCursorGlow() {

    const cursor = document.querySelector(".cursor-glow");

    if (!cursor) return;

    window.addEventListener("mousemove", (event) => {

        cursor.style.left = `${event.clientX}px`;

        cursor.style.top = `${event.clientY}px`;

    });

}

/* ==========================================================
   SCROLL TO TOP
========================================================== */

function initializeScrollTop() {

    const button = document.getElementById("scrollTop");

    if (!button) return;

    window.addEventListener("scroll", () => {

        if (window.scrollY > 500) {

            button.classList.add("show");

        } else {

            button.classList.remove("show");

        }

    });

    button.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}

/* ==========================================================
   SMOOTH SCROLL
========================================================== */

function initializeSmoothScrolling() {

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const target = document.querySelector(link.getAttribute("href"));

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({

                behavior: "smooth",

                block: "start"

            });

        });

    });

}

/* ==========================================================
   COUNTER ANIMATION
========================================================== */

function initializeCounters() {

    const counters = document.querySelectorAll(".counter");

    if (!counters.length) return;

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            const counter = entry.target;

            const target = Number(counter.dataset.target);

            let current = 0;

            const step = Math.max(1, Math.ceil(target / 60));

            const timer = setInterval(() => {

                current += step;

                if (current >= target) {

                    current = target;

                    clearInterval(timer);

                }

                counter.textContent = `${current}+`;

            }, 25);

            observer.unobserve(counter);

        });

    }, {

        threshold: 0.5

    });

    counters.forEach(counter => observer.observe(counter));

}

/* ==========================================================
   CURRENT YEAR
========================================================== */

function initializeCurrentYear() {

    const year = document.getElementById("currentYear");

    if (year) {

        year.textContent = new Date().getFullYear();

    }

}

console.log("✅ DYNN Projects initialized successfully.");
