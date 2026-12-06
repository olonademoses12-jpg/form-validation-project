(() => {
  "use strict";

  const form = document.getElementById("signup-form");
  const submitBtn = form.querySelector(".submit-button");
  const successMsg = document.getElementById("form-success");
  const ruleItems = document.querySelectorAll("#password-rules [data-rule]");

  const inputs = {
    name: document.getElementById("name"),
    email: document.getElementById("email"),
    password: document.getElementById("password"),
    confirmPassword: document.getElementById("confirm-password"),
    terms: document.getElementById("terms"),
  };

  const wrappers = {};
  Object.keys(inputs).forEach((key) => {
    wrappers[key] = form.querySelector(`[data-field="${key}"]`);
  });

  const feedbackEl = (key) =>
    document.getElementById(key === "confirmPassword" ? "confirm-password-feedback" : `${key}-feedback`);

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const passwordChecks = {
    length: (v) => v.length >= 8,
    case: (v) => /[a-z]/.test(v) && /[A-Z]/.test(v),
    number: (v) => /\d/.test(v),
    symbol: (v) => /[^A-Za-z0-9\s]/.test(v),
  };

  // Each validator returns "" when valid, or an error message.
  const validators = {
    name() {
      const v = inputs.name.value.trim();
      if (!v) return "Please enter your name.";
      if (v.length < 3) return "Name must be at least 3 characters.";
      if (v.length > 30) return "Name must be 30 characters or less.";
      return "";
    },
    email() {
      const v = inputs.email.value.trim();
      if (!v) return "Please enter your email.";
      if (!EMAIL_RE.test(v)) return "Please enter a valid email.";
      return "";
    },
    password() {
      const v = inputs.password.value;
      if (!v) return "Please create a password.";
      if (!passwordChecks.length(v)) return "Use at least 8 characters.";
      if (!passwordChecks.case(v)) return "Mix uppercase and lowercase letters.";
      if (!passwordChecks.number(v)) return "Add at least one number.";
      if (!passwordChecks.symbol(v)) return "Add at least one symbol (e.g. @ or #).";
      return "";
    },
    confirmPassword() {
      const v = inputs.confirmPassword.value;
      if (!v) return "Please confirm your password.";
      if (v !== inputs.password.value) return "Passwords don't match.";
      return "";
    },
    terms() {
      return inputs.terms.checked ? "" : "You need to accept the terms to continue.";
    },
  };

  // Fields only show red/green once the user has interacted with them.
  const touched = new Set();

  function paint(key, message) {
    const valid = message === "";
    wrappers[key].classList.toggle("is-valid", valid);
    wrappers[key].classList.toggle("is-invalid", !valid);
    feedbackEl(key).textContent = valid ? "" : message;
    inputs[key].setAttribute("aria-invalid", String(!valid));
  }

  function resetPaint(key) {
    wrappers[key].classList.remove("is-valid", "is-invalid");
    feedbackEl(key).textContent = "";
    inputs[key].removeAttribute("aria-invalid");
  }

  function validate(key) {
    const message = validators[key]();
    if (touched.has(key)) paint(key, message);
    return message === "";
  }

  function updatePasswordRules() {
    const v = inputs.password.value;
    ruleItems.forEach((li) => {
      li.classList.toggle("met", passwordChecks[li.dataset.rule](v));
    });
  }

  function updateSubmitState() {
    const allValid = Object.keys(validators).every((key) => validators[key]() === "");
    submitBtn.disabled = !allValid;
    submitBtn.setAttribute("aria-disabled", String(!allValid));
    return allValid;
  }

  function handleChange(key) {
    touched.add(key);
    successMsg.textContent = "";

    if (key === "password") {
      updatePasswordRules();
      // Keep confirm field in sync when the password changes.
      if (inputs.confirmPassword.value) {
        touched.add("confirmPassword");
        validate("confirmPassword");
      }
    }

    validate(key);
    updateSubmitState();
  }

  ["name", "email", "password", "confirmPassword"].forEach((key) => {
    inputs[key].addEventListener("input", () => handleChange(key));
    inputs[key].addEventListener("blur", () => {
      touched.add(key);
      validate(key);
      updateSubmitState();
    });
  });

  inputs.terms.addEventListener("change", () => handleChange("terms"));

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    // Safety net in case the button was bypassed.
    Object.keys(validators).forEach((key) => touched.add(key));
    const results = Object.keys(validators).map((key) => [key, validate(key)]);
    const firstInvalid = results.find(([, ok]) => !ok);

    if (firstInvalid) {
      inputs[firstInvalid[0]].focus();
      updateSubmitState();
      return;
    }

    const payload = {
      name: inputs.name.value.trim(),
      email: inputs.email.value.trim(),
      password: inputs.password.value,
    };

    // TODO: send `payload` to your backend here, e.g.
    // fetch("/api/signup", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    console.log("Sign-up payload ready:", { ...payload, password: "••••••••" });

    successMsg.textContent = `Welcome to Bite Club, ${payload.name}! Your account is ready.`;
    form.reset();
    touched.clear();
    Object.keys(inputs).forEach(resetPaint);
    updatePasswordRules();
    updateSubmitState();
  });

  // Initial state: neutral fields, locked button.
  updatePasswordRules();
  updateSubmitState();
})();

// Show and hide password
document.querySelectorAll(".toggle-password").forEach(button => {
    button.addEventListener("click", function () {
        const input = document.getElementById(this.getAttribute("aria-controls"));

        if (input.type === "password") {
            input.type = "text";
            this.textContent = "Hide";
            this.setAttribute("aria-label", "Hide password");
        } else {
            input.type = "password";
            this.textContent = "Show";
            this.setAttribute("aria-label", "Show password");
        }
    });
});
