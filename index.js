// Add event listener for radio buttons, and change background color based on focused state
const radioButtonGE = document.getElementById('query_type_ge');
const radioButtonSR = document.getElementById('query_type_sr');
const radioButtonSectionGE = document.getElementById('radio_button_section_ge');
const radioButtonSectionSR = document.getElementById('radio_button_section_sr');

radioButtonGE.addEventListener('focus', function (e) {
  radioButtonSectionGE.classList.add('radio_button_section_background');
  radioButtonSectionSR.classList.remove('radio_button_section_background');
});

radioButtonSR.addEventListener('focus', function (e) {
  radioButtonSectionSR.classList.add('radio_button_section_background');
  radioButtonSectionGE.classList.remove('radio_button_section_background');
});

// Add event listener for the background of radio buttons, and do the following:
// 1. Change the value of respective radio button
// 2. Change the background color
radioButtonSectionGE.addEventListener('click', function (e) {
  radioButtonGE.checked = true;
  radioButtonSectionGE.classList.add('radio_button_section_background');
  radioButtonSectionSR.classList.remove('radio_button_section_background');
});
radioButtonSectionSR.addEventListener('click', function (e) {
  radioButtonSR.checked = true;
  radioButtonSectionSR.classList.add('radio_button_section_background');
  radioButtonSectionGE.classList.remove('radio_button_section_background');
});

// Selecting input fields
const fName = document.getElementById('first_name');
const sName = document.getElementById('second_name');
const email = document.getElementById('email');
const message = document.getElementById('message');
const consent = document.getElementById('consent_chckbx');
// Selecting the <small> element for query type
const qTypeErr = document.getElementById('query_type_error');
// Selecting the <small> element for consent check box
const consentErr = document.getElementById('consent_error');
// Selecting the header element
const header = document.querySelector('header');
// Add event listener for the form submission event to check the validity of field values
const form = document.getElementById('form');

// Defining a function to check whether required field is empty
const isEmpty = (value) => value.trim() === '';

const re = /^[A-Za-z0-9]+@[A-Za-z0-9]+\.[A-Za-z]+$/;

form.addEventListener('submit', function (e) {
  // Variable for checking whether all fields are valid
  let isValidForSubmission = 0;
  e.preventDefault();
  isEmpty(fName.value)
    ? fName.parentElement.classList.add('error')
    : fName.parentElement.classList.remove('error') & isValidForSubmission++;
  isEmpty(sName.value)
    ? sName.parentElement.classList.add('error')
    : sName.parentElement.classList.remove('error') & isValidForSubmission++;
  isEmpty(email.value) &&
  !email.value.match(/^[A-Za-z0-9]+@[A-Za-z0-9]+\.[A-Za-z]+$/)
    ? email.parentElement.classList.add('error')
    : email.parentElement.classList.remove('error') & isValidForSubmission++;
  radioButtonGE.checked === true || radioButtonSR.checked === true
    ? (qTypeErr.style.visibility = 'hidden') & isValidForSubmission++
    : (qTypeErr.style.visibility = 'visible');
  isEmpty(message.value)
    ? message.parentElement.classList.add('error')
    : message.parentElement.classList.remove('error') & isValidForSubmission++;

  consent.checked
    ? consentErr.parentElement.classList.remove('error') &
      isValidForSubmission++
    : consentErr.parentElement.classList.add('error');

  isValidForSubmission === 6
    ? (header.style.visibility = 'visible')
    : (header.style.visibility = 'hidden');
});
