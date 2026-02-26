const swiperCenter = new Swiper('.swiper-center', {
  loop: true,
  slidesPerView: 'auto',
  centeredSlides: true,
  spaceBetween: 40,
  autoplay: {
    delay: 2500,           
    disableOnInteraction: false, 
  },

  allowTouchMove: false
});

var swiperThumbs = new Swiper(".swiper-thumbs", {
  spaceBetween: 10,
  slidesPerView: 4,
  freeMode: true,
  watchSlidesProgress: true,
  slideToClickedSlide: true,
});

var swiperGallery = new Swiper(".swiper-gallery", {
  loop: true,
  spaceBetween: 10,
  parallax: true,
  thumbs: {
    swiper: swiperThumbs,
  },
on: {
    init: function () {
      updateThumbGrayscale(this.realIndex);
    },
    slideChange: function () {
      updateThumbGrayscale(this.realIndex);
    }
  }
});

function updateThumbGrayscale(activeIndex) {
  swiperThumbs.slides.forEach((slide, index) => {
    slide.classList.remove("is-grayscale");

    if (index === activeIndex) {
      slide.classList.add("is-grayscale");
    }
  });
}



  var swiperCenterDua = new Swiper(".swiper-center-dua", {
    loop: true,            
    slidesPerView: 3,      
    spaceBetween: 6,     
    speed: 2500,           
    autoplay: {
      delay: 0,           
      disableOnInteraction: false,
    },
    freeMode: true,        
    freeModeMomentum: false, 
  });


const swiperCustom = new Swiper('.swiper-custom', {
  loop: true,

  autoplay: {
    delay: 4000,
    disableOnInteraction: false,
  },

  speed: 1200, 

  effect: 'fade',
  fadeEffect: {
    crossFade: true, 
  },

  pagination: {
    el: '.swiper-pagination',
    clickable: false, 
  },

  allowTouchMove: false, 

  navigation: false, 
});











