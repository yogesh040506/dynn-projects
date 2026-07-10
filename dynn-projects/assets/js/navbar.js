/* ==========================================================
   DYNN PROJECTS
   navbar.js
   Premium Navigation Controller
========================================================== */

class Navbar {

    constructor() {

        this.navbar =
            document.querySelector(".navbar");

        this.menuToggle =
            document.querySelector(".menu-toggle");

        this.mobileMenu =
            document.querySelector(".mobile-menu");

        this.backdrop =
            document.querySelector(".menu-backdrop");

        this.closeButton =
            document.querySelector(".close-menu");

        this.navLinks =
            document.querySelectorAll(
                ".nav-links a, .mobile-menu a"
            );

        this.sections =
            document.querySelectorAll("section[id]");

        this.isMenuOpen = false;

        this.initialize();

    }

    /* =====================================
       INIT
    ===================================== */

    initialize() {

        this.handleScroll();

        this.initializeMenu();

        this.initializeActiveLinks();

        this.initializeSmoothNavigation();

        window.addEventListener(
            "scroll",
            () => {

                this.handleScroll();

                this.updateActiveLink();

            }
        );

    }

    /* =====================================
       STICKY NAVBAR
    ===================================== */

    handleScroll() {

        if (!this.navbar) return;

        if (window.scrollY > 40) {

            this.navbar.classList.add("scrolled");

        }

        else {

            this.navbar.classList.remove("scrolled");

        }

    }

    /* =====================================
       MOBILE MENU
    ===================================== */

    initializeMenu() {

        if (!this.menuToggle) return;

        this.menuToggle.addEventListener(
            "click",
            () => this.toggleMenu()
        );

        if (this.closeButton) {

            this.closeButton.addEventListener(
                "click",
                () => this.closeMenu()
            );

        }

        if (this.backdrop) {

            this.backdrop.addEventListener(
                "click",
                () => this.closeMenu()
            );

        }

        document.addEventListener(
            "keydown",
            (event) => {

                if (
                    event.key === "Escape" &&
                    this.isMenuOpen
                ) {

                    this.closeMenu();

                }

            }
        );

    }

    toggleMenu() {

        this.isMenuOpen
            ? this.closeMenu()
            : this.openMenu();

    }

    openMenu() {

        this.isMenuOpen = true;

        this.menuToggle.classList.add("active");

        this.mobileMenu?.classList.add("active");

        this.backdrop?.classList.add("active");

        document.body.style.overflow = "hidden";

    }

    closeMenu() {

        this.isMenuOpen = false;

        this.menuToggle?.classList.remove("active");

        this.mobileMenu?.classList.remove("active");

        this.backdrop?.classList.remove("active");

        document.body.style.overflow = "";

    }

    /* =====================================
       CLOSE AFTER CLICK
    ===================================== */

    initializeSmoothNavigation() {

        this.navLinks.forEach(link => {

            link.addEventListener(
                "click",
                () => {

                    this.closeMenu();

                }
            );

        });

    }

    /* =====================================
       ACTIVE LINKS
    ===================================== */

    initializeActiveLinks() {

        this.updateActiveLink();

    }

    updateActiveLink() {

        let currentSection = "";

        this.sections.forEach(section => {

            const offset =
                section.offsetTop - 140;

            if (window.scrollY >= offset) {

                currentSection = section.id;

            }

        });

        this.navLinks.forEach(link => {

            link.classList.remove("active");

            const href =
                link.getAttribute("href");

            if (
                href === `#${currentSection}`
            ) {

                link.classList.add("active");

            }

        });

    }

}

/* ==========================================
   INITIALIZE
========================================== */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        new Navbar();

    }
);

console.log(
    "✅ navbar.js loaded successfully."
);