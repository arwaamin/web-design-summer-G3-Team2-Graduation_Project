document.addEventListener("DOMContentLoaded", () => {

    // ==========================
    // Elements
    // ==========================
    const form = document.getElementById("accountForm");
    const formMsg = document.getElementById("formMsg");

    const firstName = document.getElementById("firstName");
    const lastName = document.getElementById("lastName");
    const displayName = document.getElementById("displayName");
    const email = document.getElementById("email");

    const oldPassword = document.getElementById("oldPassword");
    const newPassword = document.getElementById("newPassword");
    const repeatPassword = document.getElementById("repeatPassword");

    const oldPasswordError = document.getElementById("oldPasswordError");
    const newPasswordError = document.getElementById("newPasswordError");
    const repeatPasswordError = document.getElementById("repeatPasswordError");

    // ==========================
    // Patterns
    // ==========================
    const namePattern = /^[A-Za-z\s]+$/;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

    // ==========================
    // Name Validation
    // ==========================
    function validateName(input, errorId, fieldName) {

        const error = document.getElementById(errorId);

        input.addEventListener("input", () => {

            const value = input.value.trim();
            const lettersOnly = value.replace(/\s/g, "");

            // Update Sidebar Name
            if (input.id === "displayName") {

                const userNameDisplay = document.getElementById("userNameDisplay");

                if (userNameDisplay) {
                    userNameDisplay.textContent = value || "Sofia Havertz";
                }
            }

            if (lettersOnly.length === 0) {

                input.setCustomValidity(`Please enter your ${fieldName.toLowerCase()}.`);
                error.textContent = `Please enter your ${fieldName.toLowerCase()}.`;

            }
            else if (!namePattern.test(value)) {

                input.setCustomValidity("Letters only.");
                error.textContent = `${fieldName} must contain letters only.`;

            }
            else if (lettersOnly.length < 3) {

                input.setCustomValidity("At least 3 letters.");
                error.textContent = `${fieldName} must be at least 3 letters.`;

            }
            else {

                input.setCustomValidity("");

            }

            if (form.classList.contains("was-validated")) {
                input.reportValidity();
            }

        });

    }

    validateName(firstName, "firstNameError", "First name");
    validateName(lastName, "lastNameError", "Last name");
    validateName(displayName, "displayNameError", "Display name");


    // ==========================
    // Email Validation
    // ==========================
    email.addEventListener("input", () => {

        const value = email.value.trim();

        if (value === "") {

            email.setCustomValidity("Please enter your email.");

        }
        else if (!emailPattern.test(value)) {

            email.setCustomValidity("Please enter a valid email address.");

        }
        else {

            email.setCustomValidity("");

        }

        if (form.classList.contains("was-validated")) {
            email.reportValidity();
        }

    });


    // ==========================
    // Old Password Validation
    // ==========================
    function validateOldPassword() {

        if (
            (newPassword.value.trim() !== "" ||
                repeatPassword.value.trim() !== "") &&
            oldPassword.value.trim() === ""
        ) {

            oldPassword.classList.add("is-invalid");
            oldPasswordError.textContent = "Please enter your old password.";
            return false;
        }

        oldPassword.classList.remove("is-invalid");
        oldPasswordError.textContent = "";

        return true;

    }


    // ==========================
    // New Password Validation
    // ==========================
    function validateNewPassword() {

        const value = newPassword.value.trim();

        if (value === "") {

            newPassword.classList.remove("is-invalid");
            newPasswordError.textContent = "";
            return true;

        }

        if (!passwordPattern.test(value)) {

            newPassword.classList.add("is-invalid");
            newPasswordError.textContent =
                "Password must be at least 8 characters and contain uppercase, lowercase and a number.";

            return false;

        }

        newPassword.classList.remove("is-invalid");
        newPasswordError.textContent = "";

        return true;

    }


    // ==========================
    // Repeat Password Validation
    // ==========================
    function validateRepeatPassword() {

        const value = repeatPassword.value.trim();

        if (value === "") {

            repeatPassword.classList.remove("is-invalid");
            repeatPasswordError.textContent = "";
            return true;

        }

        if (value !== newPassword.value.trim()) {

            repeatPassword.classList.add("is-invalid");
            repeatPasswordError.textContent = "Passwords do not match.";

            return false;

        }

        repeatPassword.classList.remove("is-invalid");
        repeatPasswordError.textContent = "";

        return true;

    }


    // ==========================
    // Password Events
    // ==========================
    newPassword.addEventListener("input", () => {

        validateOldPassword();
        validateNewPassword();
        validateRepeatPassword();

    });

    repeatPassword.addEventListener("input", validateRepeatPassword);

    oldPassword.addEventListener("input", validateOldPassword);


    // ==========================
    // Submit
    // ==========================
    form.addEventListener("submit", (e) => {

        e.preventDefault();

        formMsg.innerHTML = "";
        form.classList.add("was-validated");

        const oldValid = validateOldPassword();
        const newValid = validateNewPassword();
        const repeatValid = validateRepeatPassword();

        if (!form.checkValidity()) return;

        if (!oldValid || !newValid || !repeatValid) return;

        formMsg.innerHTML = `
            <div class="alert alert-success py-2 px-3 mb-0">
                Changes saved successfully.
            </div>
        `;

    });

});