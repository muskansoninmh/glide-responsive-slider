import type { SliderSlide } from "../types/slider.types";
import { createCardSlide } from "./Card";
import { createHeroSlide } from "./Hero";
import { createImageSlide } from "./Image";

export function createSlideElement(slide: SliderSlide): HTMLElement {
  switch (slide.type) {
    case "image":
      return createImageSlide(slide);
    case "card":
      return createCardSlide(slide);
    case "hero":
      return createHeroSlide(slide);
    default: {
      const exhaustive: never = slide;
      return exhaustive;
    }
  }
}
