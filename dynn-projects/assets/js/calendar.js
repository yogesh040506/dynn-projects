/* ==========================================================
   DYNN PROJECTS
   calendar.js
   Smart Callback Calendar
========================================================== */

class CallbackCalendar {

    constructor() {

        this.currentDate = new Date();

        this.selectedDate = null;

        this.selectedTime = null;

        this.monthNames = [

            "January",
            "February",
            "March",
            "April",
            "May",
            "June",
            "July",
            "August",
            "September",
            "October",
            "November",
            "December"

        ];

        this.timeSlots = [

            "10:00 AM",
            "11:30 AM",
            "02:00 PM",
            "03:30 PM",
            "05:00 PM",
            "06:30 PM"

        ];

        this.initialize();

    }

    /* ==========================================
       INITIALIZE
    ========================================== */

    initialize() {

        this.monthLabel =

            document.querySelector(".calendar-header h4");

        this.calendarGrid =

            document.querySelector(".calendar-grid");

        this.previousButton =

            document.querySelector(".calendar-header button:first-child");

        this.nextButton =

            document.querySelector(".calendar-header button:last-child");

        this.timeContainer =

            document.querySelector(".time-slots");

        if (!this.calendarGrid) return;

        this.previousButton?.addEventListener(

            "click",

            () => this.previousMonth()

        );

        this.nextButton?.addEventListener(

            "click",

            () => this.nextMonth()

        );

        this.renderCalendar();

        this.renderTimeSlots();

    }

    /* ==========================================
       RENDER CALENDAR
    ========================================== */

    renderCalendar() {

        this.calendarGrid.innerHTML = "";

        const year = this.currentDate.getFullYear();

        const month = this.currentDate.getMonth();

        this.monthLabel.textContent =

            `${this.monthNames[month]} ${year}`;

        const firstDay =

            new Date(year, month, 1).getDay();

        const totalDays =

            new Date(year, month + 1, 0).getDate();

        for (let i = 0; i < firstDay; i++) {

            const empty =

                document.createElement("div");

            this.calendarGrid.appendChild(empty);

        }

        const today = new Date();

        for (let day = 1; day <= totalDays; day++) {

            const button =

                document.createElement("button");

            button.textContent = day;

            const buttonDate =

                new Date(year, month, day);

            if (

                buttonDate <

                new Date(

                    today.getFullYear(),

                    today.getMonth(),

                    today.getDate()

                )

            ) {

                button.disabled = true;

                button.classList.add("disabled");

            }

            button.addEventListener(

                "click",

                () => {

                    this.selectDate(

                        button,

                        buttonDate

                    );

                }

            );

            this.calendarGrid.appendChild(button);

        }

    }

    /* ==========================================
       SELECT DATE
    ========================================== */

    selectDate(button, date) {

        this.calendarGrid

            .querySelectorAll("button")

            .forEach(btn =>

                btn.classList.remove("selected")

            );

        button.classList.add("selected");

        this.selectedDate = date;

    }

    /* ==========================================
       MONTH
    ========================================== */

    previousMonth() {

        this.currentDate.setMonth(

            this.currentDate.getMonth() - 1

        );

        this.renderCalendar();

    }

    nextMonth() {

        this.currentDate.setMonth(

            this.currentDate.getMonth() + 1

        );

        this.renderCalendar();

    }

    /* ==========================================
       TIME SLOTS
    ========================================== */

    renderTimeSlots() {

        if (!this.timeContainer) return;

        this.timeContainer.innerHTML = "";

        this.timeSlots.forEach(time => {

            const button =

                document.createElement("button");

            button.innerText = time;

            button.addEventListener(

                "click",

                () => {

                    this.selectTime(

                        button,

                        time

                    );

                }

            );

            this.timeContainer.appendChild(button);

        });

    }

    /* ==========================================
       SELECT TIME
    ========================================== */

    selectTime(button, time) {

        this.timeContainer

            .querySelectorAll("button")

            .forEach(btn =>

                btn.classList.remove("selected")

            );

        button.classList.add("selected");

        this.selectedTime = time;

    }

    /* ==========================================
       GET CALLBACK DATA
    ========================================== */

    getSelection() {

        return {

            callbackDate:

                this.selectedDate,

            callbackTime:

                this.selectedTime

        };

    }

}

/* ==========================================
   INITIALIZE
========================================== */

document.addEventListener(

    "DOMContentLoaded",

    () => {

        window.callbackCalendar =

            new CallbackCalendar();

    }

);

console.log(

    "✅ calendar.js Loaded Successfully"

);