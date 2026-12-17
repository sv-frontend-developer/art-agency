const images = [...document.querySelectorAll('[data-js-slider-image]')];
const newBlock = document.createElement('div');
document.querySelector('main').append(newBlock);
const cross = document.createElement('div');
newBlock.append(cross);

let currentImage = null;
let originalParent = null;
let originalNextSibling = null;

const createOverlay = (image) => {
  currentImage = image;
  originalParent = image.parentElement;
  originalNextSibling = image.nextSibling;

  newBlock.classList.add('new-over-block', 'visible');
  
  cross.classList.add('cross', 'visible');
  

  newBlock.append(image);
  image.classList.remove('work__body-image');
  image.classList.add('image-over');
}

const closeOverlay = () => {
  if (!currentImage) return;

  newBlock.classList.remove('visible');
  cross.classList.remove('visible');

  currentImage.classList.remove('image-over');
  currentImage.classList.add('work__body-image');
  

  originalParent.insertBefore(currentImage, originalNextSibling);

  currentImage = null;
  originalParent = null;
  originalNextSibling = null;
}

const selectImage = () => {
  images.forEach(image => {
    image.addEventListener('click', () => {
      if(currentImage) return;

      createOverlay(image);
      
    });
  });

  

  cross.addEventListener('click', closeOverlay);
}

export default selectImage;