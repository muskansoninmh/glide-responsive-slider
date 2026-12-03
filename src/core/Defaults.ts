import type { SliderOptions } from "../types/slider.types";

export const HERO_DEFAULTS: SliderOptions = {
  slidesToShow: 1,
  slidesToScroll: 1,
  arrows: true,
  dots: true,
  infinite: true,
  autoplay: true,
  autoplayDelay: 3000,
  pauseOnHover: true,
  swipe: true
};

export const CAROUSEL_DEFAULTS: SliderOptions = {
  slidesToShow: 4,
  slidesToScroll: 1,
  arrows: true,
  dots: true,
  infinite: false,
  autoplay: false,
  swipe: true,
  gap: 16,
  responsive: {
    640: {
      slidesToShow: 2,
      slidesToScroll: 1,
      arrows: false
    },
    1024: {
      slidesToShow: 3,
      slidesToScroll: 1,
      arrows: false
    }
  }
};
