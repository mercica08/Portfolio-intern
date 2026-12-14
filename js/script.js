// Contact form validation. Nothing is sent anywhere.
(function () {
  "use strict";

  const form = document.getElementById("contact-form");
  if (!form) return;

  const status = document.getElementById("form-status");
  const fields = Array.from(form.querySelectorAll("input, textarea"));

  // Return an error message, or an empty string if the field is fine.
  function getError(field) {
    const value = field.value.trim();
    const name = field.labels[0].textContent.replace(" (required)", "").toLowerCase();

    if (value === "") return "Enter your " + name + ".";
    if (field.type === "email" && field.validity.typeMismatch) {
      return "Enter an email address like name@example.com.";
    }
    if (field.minLength > 0 && value.length < field.minLength) {
      return "Your " + name + " needs at least " + field.minLength + " characters.";
    }
    return "";
  }

  function validate(field) {
    const message = getError(field);
    document.getElementById(field.id + "-error").textContent = message;
    if (message) {
      field.setAttribute("aria-invalid", "true");
    } else {
      field.removeAttribute("aria-invalid");
    }
    return message === "";
  }

  // Use our messages instead of the browser's pop-up bubbles.
  form.noValidate = true;
  form.querySelector("button").disabled = false;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const invalid = fields.filter(function (field) { return !validate(field); });

    if (invalid.length > 0) {
      status.textContent = "Please correct " + invalid.length +
        (invalid.length === 1 ? " field." : " fields.");
      invalid[0].focus();
    } else {
      status.textContent = "Your entries are valid, but the message has not been sent. " +
        "This form is not connected to a backend. Please email alex.smith@example.com.";
    }
  });

  // After an error appears, update it as the person types.
  fields.forEach(function (field) {
    field.addEventListener("input", function () {
      status.textContent = "";
      if (field.hasAttribute("aria-invalid")) validate(field);
    });
  });
})();
