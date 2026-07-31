document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("signInForm");
  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");
  const rememberMeCheckbox = document.getElementById("rememberMe");
  const togglePassword = document.getElementById("togglePassword");
  const eyeIcon = document.getElementById("eyeIcon");

  togglePassword.addEventListener("click", () => {
    const type = passwordInput.getAttribute("type") === "password" ? "text" : "password";
    passwordInput.setAttribute("type", type);
    eyeIcon.classList.toggle("fa-eye");
    eyeIcon.classList.toggle("fa-eye-slash");
  });

  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let isValid = true;
    const usernameValue = usernameInput.value.trim();
    const passwordValue = passwordInput.value.trim();

    if (usernameValue == "" || !isValidEmail(usernameValue)) {
      showError(usernameInput);
      isValid = false;
    } else {
      showSuccess(usernameInput);
    }

    if (passwordValue.length < 6) {
      showError(passwordInput);
      isValid = false;
    } else {
      showSuccess(passwordInput);
    }

    if (isValid) {
      const userData = {
        email: usernameValue,
        password: passwordValue, 
        rememberMe: rememberMeCheckbox.checked,
        loginTime: new Date().toISOString()
      };

      localStorage.setItem("userSession", JSON.stringify(userData));
      alert("Sign In Successful & Data Saved to Local Storage!");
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

  [usernameInput, passwordInput].forEach((input) => {
    input.addEventListener("input", () => {
      if (input.value.trim() !== "") {
        input.classList.remove("is-invalid");
      }
    });
  });
});