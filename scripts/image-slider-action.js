const initScroll = (block) => {
  const slider = block.querySelector('[data-js-slider]');
  const images = [...block.querySelectorAll('[data-js-slider-image]')];
  const indicators = [...block.querySelectorAll('[data-js-slider-indicator]')];

  if (!slider || !images.length || !indicators.length) return;

  let ticking = false;

  const updateActiveIndicator = () => {
    const sliderRect = slider.getBoundingClientRect();

    const scrollPaddingLeft = parseFloat(getComputedStyle(slider).scrollPaddingLeft) || 0;

    const snapPosition = sliderRect.left + slider.clientLeft + scrollPaddingLeft;
    
    const maxScroll = slider.scrollWidth - slider.clientWidth;

    let activeIndex = 0;
    
    if (slider.scrollLeft >= maxScroll - 2 ) {
      activeIndex = images.length - 1;
    } else {
      let minDistance = Infinity;

        images.forEach((image, index) => {
        const imageLeft  = image.getBoundingClientRect().left;
        const distance = Math.abs(imageLeft - snapPosition);

        if (distance < minDistance) {
          minDistance = distance;
          activeIndex = index;
        }
      });
    }
    

    indicators.forEach((indicator, index) => {
      indicator.classList.toggle('is-active',  index === activeIndex);
    });

    ticking = false;
  };

  slider.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateActiveIndicator);
      ticking = true;
    }
    console.log('scroll');
    
  });

  slider.addEventListener('wheel', (event) => {
    if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
      return;
    }

    const maxScroll = slider.scrollWidth - slider.clientWidth;
    const currentScroll = slider.scrollLeft;

    const isAtStart = currentScroll <= 1;
    const isAtEnd = currentScroll >= maxScroll - 1;

    if (event.deltaY > 0 && isAtEnd) {
      return;
    }

    if (event.deltaY < 0 && isAtStart) {
      return;
    }

    event.preventDefault();

    slider.scrollBy({
      left: event.deltaY,
      behavior: 'auto'
    });
  }, { passive: false });

  updateActiveIndicator();
};

const initSliders = () => {
  const blocks = document.querySelectorAll('[data-js-work]');

  blocks.forEach(block => {
    initScroll(block);
  });
};

export default initSliders;