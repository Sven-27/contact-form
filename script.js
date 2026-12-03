const firstName = document.getElementById('firstname');
const firstNameError = document.getElementById('firstname-error');
const lastName = document.getElementById('lastname');
const lastNameError = document.getElementById('lastname-error');
const email = document.getElementById('email');
const emailError = document.getElementById('email-error');
const generalEnquiry = document.getElementById('general');
const supportRequest = document.getElementById('support');
const queryError = document.getElementById('query-error');
const message = document.getElementById('message');
const messageError = document.getElementById('message-error');
const accept = document.getElementById('accept');
const acceptError = document.getElementById('accept-error');
const submitMessage = document.querySelector('.submit-message');
const submitButton = document.getElementById('submit-button');

function validateInput(name, errorElement) {
  if (name.value.trim() === '') {
    errorElement.style.display = 'block';
    name.classList.add('error-border');
    name.setAttribute('aria-invalid', 'true');
    name.focus();
    return false;
  } else {
    errorElement.style.display = 'none';
    name.classList.remove('error-border');
    name.setAttribute('aria-invalid', 'false');
    return true;
  }
}

function validateInputEmail(email, errorElement) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.value)) {
    errorElement.style.display = 'block';
    email.classList.add('error-border');
    email.setAttribute('aria-invalid', 'true');
    email.focus();
    return false;
  } else {
    errorElement.style.display = 'none';
    email.classList.remove('error-border');
    email.setAttribute('aria-invalid', 'false');
    return true;
  } 
}

function validateInputRadio(general, support, errorElement) {
  if (!general.checked && !support.checked) {
    errorElement.style.display = 'block';
    general.setAttribute('aria-invalid', 'true');
    support.setAttribute('aria-invalid', 'true');
    general.focus();
    return false;
  } else {
    errorElement.style.display = 'none';
    general.setAttribute('aria-invalid', 'false');
    support.setAttribute('aria-invalid', 'false');
    return true;
  }
}

function validateInputAccept(checked, errorElement) {
  if (checked.checked === false) {
    errorElement.style.display = 'block';
    checked.setAttribute('aria-invalid', 'true');
    checked.focus();
    return false;
  } else {
    errorElement.style.display = 'none';
    checked.setAttribute('aria-invalid', 'false');
    return true;
  }
}

function resetForm() {
  firstName.value = '';
  lastName.value = '';
  email.value = '';
  generalEnquiry.checked = false;
  supportRequest.checked = false;
  message.value = '';
  accept.checked = false;
}

function showSubmitMessage() {
  if (validateInput(firstName, firstNameError) &&
      validateInput(lastName, lastNameError) &&
      validateInputEmail(email, emailError) &&
      validateInputRadio(generalEnquiry, supportRequest, queryError) &&
      validateInput(message, messageError) &&
      validateInputAccept(accept, acceptError)) {
        submitMessage.style.display = 'block';
        setTimeout(() => {
          submitMessage.style.display = 'none';
        }, 5000);
        resetForm();
      } else {
        submitMessage.style.display = 'none';
  }
}

submitButton.addEventListener('click', function(event) {
  event.preventDefault();
  validateInput(firstName, firstNameError);
  validateInput(lastName, lastNameError);
  validateInputEmail(email, emailError);  
  validateInputRadio(generalEnquiry, supportRequest, queryError);
  validateInput(message, messageError);
  validateInputAccept(accept, acceptError);
  showSubmitMessage();
});