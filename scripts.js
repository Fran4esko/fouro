const sliders = {
  "swiper-1": null,
  "swiper-2": null
};

let isDesktop = $(window).width() >= 1200;

function initSliders() {
  if ($(window).width() >= 1200) {
    if (!sliders["swiper-1"]) {
      sliders["swiper-1"] = new Swiper(".swiper-1", {
        loop: true,
        pagination: {
          el: ".swiper-1 .swiper-pagination",
          clickable: true,
        },
        navigation: {
          nextEl: ".swiper-1 .swiper-button-next",
          prevEl: ".swiper-1 .swiper-button-prev",
        },
        autoplay: {
          delay: 5000,
          disableOnInteraction: false,
        },
        effect: "slide",
        speed: 800,
        spaceBetween: 30,
        slidesPerView: 1,
        breakpoints: {
          1200: {
            slidesPerView: 2,
          },
          1400: {
            slidesPerView: 3,
          },
        },
      });
    }

    if (!sliders["swiper-2"]) {
      sliders["swiper-2"] = new Swiper(".swiper-2", {
        loop: true,
        pagination: {
          el: ".swiper-2 .swiper-pagination",
          clickable: true,
        },
        navigation: {
          nextEl: ".swiper-2 .swiper-button-next",
          prevEl: ".swiper-2 .swiper-button-prev",
        },
        autoplay: {
          delay: 4500,
          disableOnInteraction: false,
        },
        effect: "slide",
        speed: 900,
        spaceBetween: 30,
        slidesPerView: 1,
        breakpoints: {
          1200: {
            slidesPerView: 2,
          },
          1400: {
            slidesPerView: 3,
          },
        },
      });
    }

    isDesktop = true;
  } else {
    if (sliders["swiper-1"]) {
      sliders["swiper-1"].destroy(true, true);
      sliders["swiper-1"] = null;
    }

    if (sliders["swiper-2"]) {
      sliders["swiper-2"].destroy(true, true);
      sliders["swiper-2"] = null;
    }
    isDesktop = false;
  }
}

$(document).ready(function() {
  initSliders();
});

let resizeTimeout;
$(window).on('resize', function() {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(function() {
    const newIsDesktop = $(window).width() >= 1200;
    if (newIsDesktop !== isDesktop) {
      initSliders();
    }
  }, 100);
});