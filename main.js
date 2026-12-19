
// =====================================
// CAREPOINT HOSPITAL CONFIGURATION
// =====================================

// Replace with your actual WhatsApp number.
// Use international format without the + sign.

const HOSPITAL_WHATSAPP_NUMBER = "+23470323400";

document.addEventListener("DOMContentLoaded", function () {

  // AUTOMATIC COPYRIGHT YEAR

  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }


  // MOBILE NAVIGATION

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  if (toggle && nav) {

    toggle.addEventListener("click", function () {

      const open = nav.classList.toggle("open");

      toggle.setAttribute("aria-expanded", String(open));

      toggle.textContent = open ? "×" : "☰";

    });

  }


  // WHATSAPP FLOATING BUTTON

  document.querySelectorAll("[data-whatsapp]").forEach(link => {

    link.href =
      `https://wa.me/${HOSPITAL_WHATSAPP_NUMBER}?text=` +
      encodeURIComponent(
        "Hello Veterinary Hospital. I would like to make an enquiry."
      );

    link.target = "_blank";
    link.rel = "noopener";

  });


  // APPOINTMENT FORM

  const form = document.getElementById("appointmentForm");

  if (form) {

    form.addEventListener("submit", function (event) {

      event.preventDefault();

      if (!form.reportValidity()) return;

      const data = new FormData(form);

      const message = `
NEW HOSPITAL ENQUIRY

Name: ${data.get("fullName")}

Phone: ${data.get("phone")}

Email: ${data.get("email") || "Not provided"}

Service: ${data.get("service")}

Preferred Date: ${data.get("preferredDate") || "Not specified"}

Message: ${data.get("message")}
      `;

      const whatsappURL =
        `https://wa.me/${HOSPITAL_WHATSAPP_NUMBER}?text=` +2347032343400
        encodeURIComponent(message);

      window.open(whatsappURL, "_blank", "noopener");

      const note = document.getElementById("formNote");

      if (note) {
        note.textContent =
          "WhatsApp opened. Please press Send to deliver your enquiry.";
      }

    });

  }

});
