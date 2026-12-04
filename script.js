/* Versalo signup validation and assessment analytics event. */
window.dataLayer = window.dataLayer || [];

(() => {
  const form = document.getElementById("signup-form");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const nameError = document.getElementById("name-error");
  const emailError = document.getElementById("email-error");
  const successMessage = document.getElementById("success-message");
  const successCopy = document.getElementById("success-copy");
  const currentYear = document.getElementById("current-year");

  if (currentYear) {
    currentYear.textContent = String(new Date().getFullYear());
  }

  if (!form || !nameInput || !emailInput) {
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setFieldError(input, errorElement, message) {
    errorElement.textContent = message;
    input.setAttribute("aria-invalid", message ? "true" : "false");
  }

  function clearErrors() {
    setFieldError(nameInput, nameError, "");
    setFieldError(emailInput, emailError, "");
  }

  nameInput.addEventListener("input", () => {
    if (nameInput.value.trim()) {
      setFieldError(nameInput, nameError, "");
    }
  });

  emailInput.addEventListener("input", () => {
    if (emailPattern.test(emailInput.value.trim())) {
      setFieldError(emailInput, emailError, "");
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearErrors();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    let isValid = true;

    if (!name) {
      setFieldError(nameInput, nameError, "Please enter your name.");
      isValid = false;
    }

    if (!emailPattern.test(email)) {
      setFieldError(emailInput, emailError, "Please enter a valid email address.");
      isValid = false;
    }

    if (!isValid) {
      const firstInvalidField = form.querySelector('[aria-invalid="true"]');
      if (firstInvalidField) {
        firstInvalidField.focus();
      }
      return;
    }

    window.dataLayer.push({ event: "generate_lead", plan: "starter" });

    successCopy.textContent = `Thanks, ${name}! Your signup for Versalo Starter was successful.`;
    form.hidden = true;
    successMessage.hidden = false;
  });
})();
