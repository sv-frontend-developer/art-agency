const contactUsBtn = document.querySelector('[data-js-contact-btn]');
const addressLink = document.querySelector('[data-js-address]');
const addressIcon = document.querySelector('[data-js-location-icon]');

const focusAddress = () => {
  contactUsBtn.addEventListener('click', () => {
    setTimeout(() => {
      addressLink.focus();
      addressIcon.classList.add('is-active');
    }, 1000); 

    setTimeout(() => {
      addressLink.blur();
      addressIcon.classList.remove('is-active');
    }, 2000); 
  });
  
}

export default focusAddress;