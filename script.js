
// ===================================
// RAMGOLD CAR RENTALS
// JAVASCRIPT FUNCTIONALITY
// ===================================


// WHATSAPP BUSINESS NUMBER
const WHATSAPP_NUMBER = "263772481243";


// ===================================
// MOBILE NAVIGATION
// ===================================

const menuToggle = document.getElementById("menuToggle");

const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {

    const isOpen = mainNav.classList.toggle("open");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    menuToggle.textContent = isOpen ? "×" : "☰";

});


// CLOSE MENU AFTER CLICKING A LINK

mainNav.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {

        mainNav.classList.remove("open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.textContent = "☰";

    });

});


// ===================================
// AUTOMATIC CAR SELECTION
// ===================================

document.querySelectorAll(".choose-car").forEach((link) => {

    link.addEventListener("click", () => {

        const selectedCar = link.dataset.car;

        document.getElementById("carChoice").value = selectedCar;

    });

});


// ===================================
// BOOKING DATE VALIDATION
// ===================================

const pickupDate = document.getElementById("pickupDate");

const returnDate = document.getElementById("returnDate");


pickupDate.addEventListener("change", () => {

    returnDate.min = pickupDate.value;

    if (
        returnDate.value &&
        returnDate.value < pickupDate.value
    ) {

        returnDate.value = "";

    }

});


// ===================================
// WHATSAPP BOOKING SYSTEM
// ===================================

document.getElementById("bookingForm").addEventListener("submit", (event) => {

    event.preventDefault();

    const form = event.currentTarget;

    const formError = document.getElementById("formError");

    const formData = new FormData(form);


    // GET CUSTOMER INFORMATION

    const name = String(formData.get("name")).trim();

    const phone = String(formData.get("phone")).trim();

    const car = String(formData.get("car"));

    const pickup = String(formData.get("pickup"));

    const dropoff = String(formData.get("return"));

    const message = String(formData.get("message")).trim();


    // CHECK REQUIRED INFORMATION

    if (!name || !phone || !car || !pickup || !dropoff) {

        formError.textContent =
            "Please complete all required fields.";

        return;

    }


    // CHECK BOOKING DATES

    if (dropoff < pickup) {

        formError.textContent =
            "The return date cannot be earlier than the pick-up date.";

        return;

    }


    formError.textContent = "";


    // CREATE WHATSAPP MESSAGE

    const enquiry = [

        "Hello Ramgold Car Rentals, I would like to make a booking enquiry.",

        "",

        `Name: ${name}`,

        `Phone: ${phone}`,

        `Vehicle: ${car}`,

        `Pick-up date: ${pickup}`,

        `Return date: ${dropoff}`,

        message ? `Additional details: ${message}` : "",

        "",

        "Please confirm availability and rental terms. Thank you."

    ].filter(Boolean).join("\n");


    // OPEN WHATSAPP

    const whatsappURL =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(enquiry)}`;

    window.open(
        whatsappURL,
        "_blank",
        "noopener,noreferrer"
    );

});


// ===================================
// AUTOMATIC COPYRIGHT YEAR
// ===================================

document.getElementById("year").textContent =
    new Date().getFullYear();
