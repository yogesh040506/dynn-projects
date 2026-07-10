/* ==========================================================
   DYNN PROJECTS
   promo.js
   Promo Code Manager
========================================================== */

class PromoManager {

    constructor() {

        this.validCode = "DYNN5";

        this.discount = 5;

        this.isApplied = false;

        this.initialize();

    }

    /* ==========================================
       INITIALIZE
    ========================================== */

    initialize() {

        this.promoInput = document.getElementById("promoCode");

        this.applyButton = document.getElementById("applyPromo");

        this.message = document.getElementById("promoMessage");

        if (!this.applyButton) return;

        this.applyButton.addEventListener(

            "click",

            () => this.applyPromo()

        );

        this.promoInput?.addEventListener(

            "keydown",

            (event) => {

                if (event.key === "Enter") {

                    event.preventDefault();

                    this.applyPromo();

                }

            }

        );

    }

    /* ==========================================
       APPLY PROMO
    ========================================== */

    applyPromo() {

        if (!this.promoInput) return;

        const code =

            this.promoInput.value

            .trim()

            .toUpperCase();

        if (this.isApplied) {

            this.showMessage(

                "Promo code already applied.",

                "success"

            );

            return;

        }

        if (code === this.validCode) {

            this.isApplied = true;

            this.showMessage(

                "🎉 5% Discount Applied Successfully!",

                "success"

            );

            this.applyButton.disabled = true;

            this.applyButton.innerHTML =

                `<i class="fa-solid fa-check"></i> Applied`;

            this.promoInput.disabled = true;

            window.discountApplied = true;

            window.discountPercentage = this.discount;

            this.animatePromo();

        }

        else {

            this.showMessage(

                "Invalid promo code.",

                "error"

            );

            window.discountApplied = false;

            window.discountPercentage = 0;

        }

    }

    /* ==========================================
       MESSAGE
    ========================================== */

    showMessage(message, type) {

        if (!this.message) return;

        this.message.innerHTML = message;

        this.message.className =

            `promo-message ${type}`;

    }

    /* ==========================================
       ANIMATION
    ========================================== */

    animatePromo() {

        this.message.animate(

            [

                {

                    transform: "scale(.8)",

                    opacity: .5

                },

                {

                    transform: "scale(1.1)",

                    opacity: 1

                },

                {

                    transform: "scale(1)",

                    opacity: 1

                }

            ],

            {

                duration: 500,

                easing: "ease"

            }

        );

    }

    /* ==========================================
       RESET
    ========================================== */

    reset() {

        this.isApplied = false;

        window.discountApplied = false;

        window.discountPercentage = 0;

        if (this.promoInput) {

            this.promoInput.disabled = false;

            this.promoInput.value = "";

        }

        if (this.applyButton) {

            this.applyButton.disabled = false;

            this.applyButton.innerHTML =

                "Apply Code";

        }

        if (this.message) {

            this.message.innerHTML = "";

            this.message.className =

                "promo-message";

        }

    }

}

/* ==========================================
   INITIALIZE
========================================== */

document.addEventListener(

    "DOMContentLoaded",

    () => {

        window.promoManager =

            new PromoManager();

    }

);

console.log(

    "✅ promo.js Loaded Successfully"

);