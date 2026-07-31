let contactForm = document.getElementById('contactForm')
let fullNameInput = document.getElementById('fullName')
let userEmailInput = document.getElementById('userEmail')
let messageInput = document.getElementById('message')
let submitBtn = document.getElementById('submitBtn')

// helper: show/clear error message under a given input
let handleError = (ele, msg = "") => {
    ele.nextElementSibling.innerText = msg
    ele.classList.toggle('is-invalid', msg !== "")
}

// name ==> at least 6 characters
let nameValidation = (input) => {
    let inputValue = input.value.trim()
    if (inputValue.length === 0) {
        handleError(input, "Name is required")
        return false
    } else if (inputValue.length < 6) {
        handleError(input, "Please enter at least 6 characters")
        return false
    }
    handleError(input)
    return true
}

// email ==> username@domain.subdomain
// https://mailtrap.io/blog/javascript-email-validation/
let emailValidation = (input) => {
    let inputValue = input.value.trim()
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (inputValue.length === 0) {
        handleError(input, "Email is required")
        return false
    } else if (!emailRegex.test(inputValue)) {
        handleError(input, "Please enter a valid email address")
        return false
    }
    handleError(input)
    return true
}

// message ==> not empty, at least 10 characters
let messageValidation = (input) => {
    let inputValue = input.value.trim()
    if (inputValue.length === 0) {
        handleError(input, "Message is required")
        return false
    } else if (inputValue.length < 10) {
        handleError(input, "Please write a message of at least 10 characters")
        return false
    }
    handleError(input)
    return true
}

// live validation while typing
contactForm.addEventListener('input', (e) => {
    switch (e.target.id) {
        case "fullName":
            nameValidation(e.target)
            break
        case "userEmail":
            emailValidation(e.target)
            break
        case "message":
            messageValidation(e.target)
            break
    }
})

// validate everything on submit, and stop the form if anything is invalid
contactForm.addEventListener('submit', (e) => {
    e.preventDefault()

    let isNameValid = nameValidation(fullNameInput)
    let isEmailValid = emailValidation(userEmailInput)
    let isMessageValid = messageValidation(messageInput)

    if (isNameValid && isEmailValid && isMessageValid) {
        // Form is valid - this is where you'd actually send the data (fetch / API) instead of alert
        alert("Your message has been sent successfully!")
        contactForm.reset()
        // clear error messages after reset
        handleError(fullNameInput)
        handleError(userEmailInput)
        handleError(messageInput)
    }
})