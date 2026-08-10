"use strict";

function initForms() {
  document.querySelectorAll("[data-contact-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const status = form.querySelector(".form-status");
      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const phone = String(data.get("phone") || "").trim();
      const service = String(data.get("service") || "General enquiry").trim();
      const message = String(data.get("message") || "").trim();

      if (!name || !email || !phone || !message) {
        status.textContent = "Please complete all required fields.";
        status.className = "form-status is-error";
        return;
      }

      const text = [
        "Hello Anil Ad Graphics,",
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `Service: ${service}`,
        `Message: ${message}`
      ].join("\n");

      status.textContent = "Opening WhatsApp with your enquiry…";
      status.className = "form-status is-success";
      window.open(`https://wa.me/919985421456?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    });
  });
}

initForms();
