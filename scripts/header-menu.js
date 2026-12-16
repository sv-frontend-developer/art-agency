const header = document.querySelector('[data-js-header]');
const overlay = header.querySelector('[data-js-header-overlay]');
const burgerButton = header.querySelector('[data-js-header-burger-button]');
const links = [...header.querySelectorAll('[data-js-header-link]')];

const addleStyles = () => {
  overlay.classList.add('is-active');
  burgerButton.classList.add('is-active');
  document.querySelector('html').classList.add('is-lock');
};

const removeStyles = () => {
  overlay.classList.remove('is-active');
  burgerButton.classList.remove('is-active');
  document.querySelector('html').classList.remove('is-lock');
};

const overlayFunction = () => {
  if (overlay.classList.contains('is-active')) {
    removeStyles();
  } else {
    addleStyles();
  }
};

const initHeaderOverlay = () => {
  burgerButton.addEventListener('click', overlayFunction);

  links.forEach((link) => {
    link.addEventListener('click', () => {
      removeStyles();
    });
  });
};

export default initHeaderOverlay;
