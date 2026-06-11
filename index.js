var swiper = new Swiper('.swiper', {
  slidesPerView: 'auto', // Display as many slides as possible without cropping
  spaceBetween: 20, // Add space between slides
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  breakpoints: {
    // When window width is <= 760px, display 1 slide at a time
    760: {
      slidesPerView: 1,
    },
    // When window width is <= 992px, display 2 slides at a time
    992: {
      slidesPerView: 2,
    },
    // When window width is > 992px, display 3 slides at a time
    1200: {
      slidesPerView: 3,
    },
  }
});
