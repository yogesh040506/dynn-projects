/* ==========================================================
   DYNN PROJECTS
   validation.js
   Part 1
   Professional Form Validation
========================================================== */

class FormValidator {

    constructor() {
        this.form = document.getElementById("registrationForm");

        if (!this.form) return;

        this.initialize();
    }

    /* ==========================================
       INITIALIZE
    ========================================== */

    initialize() {
        this.initializeNameValidation();
        this.initializePhoneValidation();
        this.initializeEmailValidation();
        this.initializeTextareaCounter();
    }

    /* ==========================================
       NAME VALIDATION
    ========================================== */

    initializeNameValidation() {
        const input = document.getElementById("name");

        if (!input) return;

        input.addEventListener("input", () => {
            const value = input.value.trim();

            if (value.length < 3) {
                this.showError(
                    input,
                    "Name should contain at least 3 characters."
                );
                return;
            }

            if (!/^[A-Za-z\s]+$/.test(value)) {
                this.showError(
                    input,
                    "Only alphabets are allowed."
                );
                return;
            }

            this.showSuccess(input);
        });
    }

    /* ==========================================
       PHONE VALIDATION
    ========================================== */

    initializePhoneValidation() {
        const input = document.getElementById("phone");

        if (!input) return;

        input.addEventListener("input", () => {
            // Remove any non-digit character dynamically
            input.value = input.value.replace(/\D/g, "");

            const phone = input.value;

            if (!/^[6-9]\d{9}$/.test(phone)) {
                this.showError(
                    input,
                    "Enter a valid Indian mobile number."
                );
                return;
            }

            this.showSuccess(input);
        });
    }

    /* ==========================================
       EMAIL VALIDATION
    ========================================== */

    initializeEmailValidation() {
        const input = document.getElementById("email");

        if (!input) return;

        input.addEventListener("input", () => {
            const email = input.value.trim();
            const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!regex.test(email)) {
                this.showError(
                    input,
                    "Enter a valid email address."
                );
                return;
            }

            this.showSuccess(input);
        });
    }

    /* ==========================================
       TEXTAREA COUNTER
    ========================================== */

    initializeTextareaCounter() {
        const textarea = document.getElementById("requirements");

        if (!textarea) return;

        const counter = document.createElement("small");
        counter.className = "character-counter";
        textarea.parentElement.appendChild(counter);

        // Display the initial character count on load
        counter.textContent = `${textarea.value.length} / 1000 characters`;

        textarea.addEventListener("input", () => {
            counter.textContent = `${textarea.value.length} / 1000 characters`;
        });
    }

    /* ==========================================
       HELPER METHODS (SHOW ERROR / SUCCESS)
    ========================================== */

    showError(input, message) {
        const parent = input.parentElement;
        parent.classList.add("error");
        parent.classList.remove("success");
        
        let errorElement = parent.querySelector(".error-message");
        if (!errorElement) {
            errorElement = document.createElement("small");
            errorElement.className = "error-message";
            parent.appendChild(errorElement);
        }
        errorElement.textContent = message;
    }

    showSuccess(input) {
        const parent = input.parentElement;
        parent.classList.add("success");
        parent.classList.remove("error");
        
        const errorElement = parent.querySelector(".error-message");
        if (errorElement) {
            errorElement.remove();
        }
    }
} 

// Initialize the class once the DOM is fully loaded
document.addEventListener("DOMContentLoaded", () => {
    new FormValidator();
});