const registerForm = document.getElementById('registerForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');

const pwLength = document.getElementById('pwLength');
const pwNumber = document.getElementById('pwNumber');
const pwUpper = document.getElementById('pwUpper');
const pwSpecial = document.getElementById('pwSpecial');

//Real-time password validation
passwordInput.addEventListener('input', () => {
    const val = passwordInput.value;
    pwLength.style.color = val.length >= 6 ? 'green' : 'red';
    pwNumber.style.color = /\d/.test(val) ? 'green' : 'red';
    pwUpper.style.color = /[A-Z]/.test(val) ? 'green' : 'red';
    pwSpecial.style.color = /[!@#$%^&*(),.?":{}|<>]/.test(val) ? 'green' : 'red';
});

registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();
    let valid = true;

    if (nameInput.value.trim() === '') {
        nameError.innerText = 'Name is required';
        valid = false;
    }

    if (emailInput.value.trim() === '') {
        emailError.innerText = 'Email is required';
        valid = false;
    } else if (!validateEmail(emailInput.value)){
        emailError.innerText = 'Email is invalid';
        valid = false;
    }

    const pwVal = passwordInput.value;
    if (pwVal.trim() === '') {
        passwordError.innerText = 'Password is required';
        valid = false;
    }else if (pwVal.length < 6 || !/\d/.test(pwVal) || !/[A-Z]/.test(pwVal) || !/[!@#$%^&*(),.?":{}|<>]/.test(pwVal)) {
        passwordError.innerText = 'Password does not meet requirements';
        valid = false;
    }

    if (valid){
        alert('Registered successfully!');
        registerForm.reset();
        pwLength.style.color = pwNumber.style.color = pwUpper.style.color = pwSpecial.style.color = '#555';
    }
});

function clearErrors() {
    nameError.innerText = '';
    emailError.innerText = '';
    passwordError.innerText = '';
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}