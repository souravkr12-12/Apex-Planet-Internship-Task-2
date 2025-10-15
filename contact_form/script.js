const form = document.getElementById('contact-form');
const firstnameField = document.getElementById('first_name');
const lastnameField = document.getElementById('last_name');
const phoneField = document.getElementById('phone');
const emailField = document.getElementById('email');
const messageField = document.getElementById('message');

const firstnameError = document.getElementById('first-name-error');
const lastnameError = document.getElementById('last-name-error');
const phoneError = document.getElementById('phone-error');
const emailError = document.getElementById('email-error');
const messageError = document.getElementById('message-error');

const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

form.addEventListener('submit', (e) => {
  let isValid = true;

  // Reset previous errors
  firstnameError.textContent = '';
  lastnameError.textContent = '';
  phoneError.textContent = '';
  emailError.textContent = '';
  messageError.textContent = '';

  if (firstnameField.value.trim() === '') {
    firstnameError.textContent = 'First name is required.';
    isValid = false;
  }

  if (lastnameField.value.trim() === '') {
    lastnameError.textContent = 'Last name is required.';
    isValid = false;
  }

  if (phoneField.value.trim() === '') {
    phoneError.textContent = 'Phone number is required.';
    isValid = false;
  } else if (!/^\d{10}$/.test(phoneField.value.trim())) {
    phoneError.textContent = 'Enter a valid 10-digit phone number.';
    isValid = false;
  }

  if (emailField.value.trim() === '') {
    emailError.textContent = 'Email is required.';
    isValid = false;
  } else if (!emailField.value.match(emailPattern)) {
    emailError.textContent = 'Enter a valid email address.';
    isValid = false;
  }

  if (messageField.value.trim() === '') {
    messageError.textContent = 'Message cannot be empty.';
    isValid = false;
  }

  if (!isValid) {
    e.preventDefault();
  } else {
    alert('Form submitted successfully!');
  }
});
