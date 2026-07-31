/* 
document.addEventListener('DOMContentLoaded', function() {
    const emailInput = document.getElementById('newsletter-email');
    const signupBtn = document.getElementById('newsletter-btn');

    if (signupBtn && emailInput) {
        signupBtn.addEventListener('click', function() {
            const emailValue = emailInput.value.trim();
            
            
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (emailValue === '') {
                alert('enter your  email');
                emailInput.focus();
            } else if (!emailPattern.test(emailValue)) {
                alert('enter an email contain @');
                emailInput.focus();
            } else {
                alert('thanks');
                emailInput.value = '';
            }
        });
    }
}); */