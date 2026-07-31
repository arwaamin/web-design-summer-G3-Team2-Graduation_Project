document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("signUpForm");
  const fullNameInput = document.getElementById("fullName");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const confirmPasswordInput = document.getElementById("confirmPassword");
  const termsCheck = document.getElementById("termsCheck");
  const togglePassword = document.getElementById("togglePassword");
  const eyeIcon = document.getElementById("eyeIcon");
  const switchLinks = document.querySelectorAll(".switch-page-link");

  togglePassword.addEventListener("click", () => {
    const type = passwordInput.getAttribute("type") === "password" ? "text" : "password";
    passwordInput.setAttribute("type", type);
    eyeIcon.classList.toggle("fa-eye");
    eyeIcon.classList.toggle("fa-eye-slash");
  });

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let isValid = true;

    if (fullNameInput.value.trim() == "") {
      showError(fullNameInput);
      isValid = false;
    } else {
      showSuccess(fullNameInput);
    }

    if (!isValidEmail(emailInput.value.trim())) {
      showError(emailInput);
      isValid = false;
    } else {
      showSuccess(emailInput);
    }

    if (passwordInput.value.trim().length < 6) {
      showError(passwordInput);
      isValid = false;
    } else {
      showSuccess(passwordInput);
    }

    if (
      confirmPasswordInput.value.trim() === "" ||
      confirmPasswordInput.value.trim() !== passwordInput.value.trim()
    ) {
      showError(confirmPasswordInput);
      isValid = false;
    } else {
      showSuccess(confirmPasswordInput);
    }

    if (!termsCheck.checked) {
      termsCheck.classList.add("is-invalid");
      isValid = false;
    } else {
      termsCheck.classList.remove("is-invalid");
    }

    if (isValid) {
      const newUser = {
        fullName: fullNameInput.value.trim(),
        email: emailInput.value.trim(),
        password: passwordInput.value.trim()
      };

      localStorage.setItem("registeredUser", JSON.stringify(newUser));
      alert("Account Created Successfully!");
      window.location.href = "sign_in.html";
    }
  });

  function showError(input) {
    input.classList.add("is-invalid");
    input.classList.remove("is-valid");
  }

  function showSuccess(input) {
    input.classList.remove("is-invalid");
    input.classList.add("is-valid");
  }

  [fullNameInput, emailInput, passwordInput, confirmPasswordInput].forEach((input) => {
    input.addEventListener("input", () => {
      if (input.value.trim() !== "") {
        input.classList.remove("is-invalid");
      }
    });
  });
});