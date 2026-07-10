/* ==========================================================
   DYNN PROJECTS
   modal.js
   Part 1
   Modal Controller
========================================================== */

class RegistrationModal {

    constructor() {

        /* ==========================
           ELEMENTS
        ========================== */

        this.modal =
            document.getElementById("registrationModal");

        this.closeButton =
            document.getElementById("closeRegistration");

        this.form =
            document.getElementById("registrationForm");

        this.successScreen =
            document.getElementById("successScreen");

        this.body =
            document.body;

        /* ==========================
           OPEN BUTTONS
        ========================== */

        this.openButtons = [

            document.getElementById("openRegistration"),

            document.getElementById("heroRegisterBtn"),

            document.getElementById("servicesOrderBtn"),

            document.getElementById("pricingOrderBtn"),

            document.getElementById("footerOrderBtn"),

            document.getElementById("mobileRegisterBtn"),

            document.getElementById("heroFooterBtn")

        ];

        this.currentStep = 1;

        this.totalSteps = 3;

        this.initialize();

    }

    /* =====================================================
       INITIALIZE
    ====================================================== */

    initialize() {

        this.initializeOpenButtons();

        this.initializeCloseEvents();

    }

    /* =====================================================
       OPEN BUTTONS
    ====================================================== */

    initializeOpenButtons() {

        this.openButtons.forEach(button => {

            if (!button) return;

            button.addEventListener(

                "click",

                () => this.open()

            );

        });

    }

    /* =====================================================
       CLOSE EVENTS
    ====================================================== */

    initializeCloseEvents() {

        if (this.closeButton) {

            this.closeButton.addEventListener(

                "click",

                () => this.close()

            );

        }

        /* Overlay Click */

        this.modal.addEventListener(

            "click",

            (event) => {

                if (event.target === this.modal) {

                    this.close();

                }

            }

        );

        /* ESC Key */

        document.addEventListener(

            "keydown",

            (event) => {

                if (

                    event.key === "Escape" &&

                    this.modal.classList.contains("active")

                ) {

                    this.close();

                }

            }

        );

    }

    /* =====================================================
       OPEN
    ====================================================== */

    open() {

        this.modal.classList.add("active");

        this.body.style.overflow = "hidden";

    }

    /* =====================================================
       CLOSE
    ====================================================== */

    close() {

        this.modal.classList.remove("active");

        this.body.style.overflow = "";

        this.reset();

    }

    /* =====================================================
       RESET MODAL
    ====================================================== */

    reset() {

        this.currentStep = 1;

        /* Hide Success Screen */

        if (this.successScreen) {

            this.successScreen.classList.remove("show");

        }

        /* Show Form */

        if (this.form) {

            this.form.style.display = "block";

            this.form.reset();

        }

        /* Reset Steps */

        document

            .querySelectorAll(".form-step")

            .forEach(step => {

                step.classList.remove("active");

            });

        const firstStep =

            document.getElementById("step1");

        if (firstStep) {

            firstStep.classList.add("active");

        }

        /* Reset Progress */

        document

            .querySelectorAll(".step")

            .forEach((step, index) => {

                step.classList.toggle(

                    "active",

                    index === 0

                );

            });

        /* Hide Conditional Sections */

        document

            .getElementById("studentFields")

            ?.classList.add("hidden");

        document

            .getElementById("startupFields")

            ?.classList.add("hidden");

        /* Clear Promo */

        const promo =

            document.getElementById("promoMessage");

        if (promo) {

            promo.textContent = "";

            promo.className = "promo-message";

        }

    }

}

/* ==========================================================
   INITIALIZE
========================================================== */

document.addEventListener(

    "DOMContentLoaded",

    () => {

        window.registrationModal =

            new RegistrationModal();

    }

);

console.log("✅ modal.js Part 1 Loaded");
/* ==========================================================
   DYNN PROJECTS
   modal.js
   Part 2
   Step Navigation & Dynamic Fields
========================================================== */

RegistrationModal.prototype.initializeStepNavigation = function () {

    this.steps = document.querySelectorAll(".form-step");

    this.progressSteps = document.querySelectorAll(".step");

    this.nextButtons = document.querySelectorAll(".next-btn");

    this.prevButtons = document.querySelectorAll(".prev-btn");

    this.nextButtons.forEach(button => {

        button.addEventListener("click", () => {

            const nextStep = Number(button.dataset.next);

            this.goToStep(nextStep);

        });

    });

    this.prevButtons.forEach(button => {

        button.addEventListener("click", () => {

            const previousStep = Number(button.dataset.prev);

            this.goToStep(previousStep);

        });

    });

};

/* ==========================================================
   GO TO STEP
========================================================== */

RegistrationModal.prototype.goToStep = function (step) {

    if (step < 1 || step > this.totalSteps) return;

    this.steps.forEach(item => {

        item.classList.remove("active");

    });

    const activeStep = document.getElementById(`step${step}`);

    if (activeStep) {

        activeStep.classList.add("active");

    }

    this.progressSteps.forEach((item, index) => {

        item.classList.toggle(

            "active",

            index < step

        );

    });

    this.currentStep = step;

};

/* ==========================================================
   PROFILE SWITCH
========================================================== */

RegistrationModal.prototype.initializeProfileSelector = function () {

    this.userType = document.getElementById("userType");

    this.studentFields = document.getElementById("studentFields");

    this.startupFields = document.getElementById("startupFields");

    if (!this.userType) return;

    this.userType.addEventListener(

        "change",

        () => {

            this.updateProfileFields();

        }

    );

};

/* ==========================================================
   UPDATE PROFILE
========================================================== */

RegistrationModal.prototype.updateProfileFields = function () {

    const value = this.userType.value;

    if (value === "student") {

        this.studentFields.classList.remove("hidden");

        this.startupFields.classList.add("hidden");

    }

    else if (value === "startup") {

        this.startupFields.classList.remove("hidden");

        this.studentFields.classList.add("hidden");

    }

    else {

        this.studentFields.classList.add("hidden");

        this.startupFields.classList.add("hidden");

    }

};

/* ==========================================================
   STEP VALIDATION
========================================================== */

RegistrationModal.prototype.validateCurrentStep = function () {

    const current = document.getElementById(

        `step${this.currentStep}`

    );

    const requiredFields = current.querySelectorAll(

        "[required]"

    );

    for (const field of requiredFields) {

        if (!field.value.trim()) {

            field.focus();

            if (typeof showToast === "function") {

                showToast(

                    "Please complete all required fields.",

                    "warning"

                );

            }

            return false;

        }

    }

    return true;

};

/* ==========================================================
   OVERRIDE NEXT BUTTONS
========================================================== */

RegistrationModal.prototype.initializeStepNavigation = function () {

    this.steps = document.querySelectorAll(".form-step");

    this.progressSteps = document.querySelectorAll(".step");

    document.querySelectorAll(".next-btn").forEach(button => {

        button.addEventListener("click", () => {

            if (!this.validateCurrentStep()) return;

            this.goToStep(

                Number(button.dataset.next)

            );

        });

    });

    document.querySelectorAll(".prev-btn").forEach(button => {

        button.addEventListener("click", () => {

            this.goToStep(

                Number(button.dataset.prev)

            );

        });

    });

};

/* ==========================================================
   UPDATE INITIALIZER
========================================================== */

const oldInitialize = RegistrationModal.prototype.initialize;

RegistrationModal.prototype.initialize = function () {

    oldInitialize.call(this);

    this.initializeStepNavigation();

    this.initializeProfileSelector();

};

console.log("✅ modal.js Part 2 Loaded");
/* ==========================================================
   DYNN PROJECTS
   modal.js
   Part 3
   Form Submission • Success Screen • Callback Scheduler
========================================================== */

/* ==========================================================
   FORM SUBMISSION
========================================================== */

RegistrationModal.prototype.initializeSubmission = function () {

    if (!this.form) return;

    this.form.addEventListener(

        "submit",

        async (event) => {

            event.preventDefault();

            if (!this.validateCurrentStep()) return;

            const formData = this.collectFormData();

            try {

                /* Firebase save
                   registration.js will implement saveLead()
                */

                if (typeof window.saveLead === "function") {

                    await window.saveLead(formData);

                }

                this.showSuccessScreen();

            }

            catch (error) {

                console.error(error);

                if (typeof showToast === "function") {

                    showToast(

                        "Unable to submit registration.",

                        "error"

                    );

                }

            }

        }

    );

};

/* ==========================================================
   COLLECT FORM DATA
========================================================== */

RegistrationModal.prototype.collectFormData = function () {

    const services = [];

    document.querySelectorAll(

        'input[name="services"]:checked'

    ).forEach(item => {

        services.push(item.value);

    });

    return {

        name:

            document.getElementById("name").value.trim(),

        phone:

            document.getElementById("phone").value.trim(),

        whatsapp:

            document.getElementById("whatsappPreferred").checked,

        email:

            document.getElementById("email").value.trim(),

        userType:

            document.getElementById("userType").value,

        department:

            document.getElementById("department")?.value || "",

        academicYear:

            document.getElementById("academicYear")?.value || "",

        businessIdea:

            document.getElementById("businessIdea")?.value || "",

        services,

        requirements:

            document.getElementById("requirements").value.trim(),

        promoCode:

            document.getElementById("promoCode").value.trim(),

        callbackDate: null,

        callbackTime: null,

        status: "New",

        createdAt: new Date()

    };

};

/* ==========================================================
   SUCCESS SCREEN
========================================================== */

RegistrationModal.prototype.showSuccessScreen = function () {

    this.form.style.display = "none";

    this.successScreen.classList.add("show");

};

/* ==========================================================
   CALLBACK SCHEDULER
========================================================== */

RegistrationModal.prototype.initializeCallbackScheduler = function () {

    this.selectedDate = null;

    this.selectedTime = null;

    /* Calendar */

    document

        .querySelectorAll(".calendar-grid button")

        .forEach(button => {

            button.addEventListener(

                "click",

                () => {

                    document

                        .querySelectorAll(".calendar-grid button")

                        .forEach(item => {

                            item.classList.remove("selected");

                        });

                    button.classList.add("selected");

                    this.selectedDate =

                        button.textContent.trim();

                }

            );

        });

    /* Time */

    document

        .querySelectorAll(".time-slots button")

        .forEach(button => {

            button.addEventListener(

                "click",

                () => {

                    document

                        .querySelectorAll(".time-slots button")

                        .forEach(item => {

                            item.classList.remove("selected");

                        });

                    button.classList.add("selected");

                    this.selectedTime =

                        button.textContent.trim();

                }

            );

        });

};

/* ==========================================================
   CONFIRM CALLBACK
========================================================== */

RegistrationModal.prototype.initializeConfirmButton = function () {

    const button =

        document.getElementById("confirmCallback");

    if (!button) return;

    button.addEventListener(

        "click",

        () => {

            if (!this.selectedDate ||

                !this.selectedTime) {

                if (typeof showToast === "function") {

                    showToast(

                        "Please choose a callback date and time.",

                        "warning"

                    );

                }

                return;

            }

            if (typeof showToast === "function") {

                showToast(

                    "Callback scheduled successfully!",

                    "success"

                );

            }

            setTimeout(() => {

                this.close();

            }, 1200);

        }

    );

};

/* ==========================================================
   UPDATE INITIALIZER
========================================================== */

const previousInitialize =

    RegistrationModal.prototype.initialize;

RegistrationModal.prototype.initialize = function () {

    previousInitialize.call(this);

    this.initializeSubmission();

    this.initializeCallbackScheduler();

    this.initializeConfirmButton();

};

console.log("✅ modal.js Loaded Successfully");