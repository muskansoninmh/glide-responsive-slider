import type { SliderImageSlide } from "../types/slider.types";

export function createImageSlide(slide: SliderImageSlide): HTMLElement {
  const wrapper = slide.href
    ? document.createElement("a")
    : document.createElement("div");
  wrapper.className = "slider-image-slide";
  Object.assign(wrapper.style, {
    display: "block",
    width: "100%",
    textDecoration: "none"
  }, slide.style);

  if (wrapper instanceof HTMLAnchorElement && slide.href) {
    wrapper.href = slide.href;
    if (slide.target) {
      wrapper.target = slide.target;
      if (slide.target === "_blank") {
        wrapper.rel = "noopener noreferrer";
      }
    }
  }

  const image = document.createElement("img");
  image.src = slide.src;
  image.alt = slide.alt ?? "";
  Object.assign(image.style, {
    display: "block",
    width: "100%",
    height: "auto",
    objectFit: "cover"
  }, slide.imageStyle);
  wrapper.appendChild(image);

  if (slide.onClick) {
    wrapper.style.cursor = "pointer";
    wrapper.addEventListener("click", slide.onClick);
  }

  return wrapper;
}
