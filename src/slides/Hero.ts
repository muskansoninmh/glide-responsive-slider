import { createActionElement } from "./Action";
import type {
  SliderHeroSlide,
  SliderHeroTextPosition,
  SliderStyle
} from "../types/slider.types";

function getTextPositionStyle(position: SliderHeroTextPosition): SliderStyle {
  const inset = "clamp(10px, 3vw, 24px)";

  switch (position) {
    case "top-left":
      return { top: inset, left: inset };
    case "top-center":
      return { top: inset, left: "50%", transform: "translateX(-50%)" };
    case "top-right":
      return { top: inset, right: inset };
    case "center-left":
      return { top: "50%", left: inset, transform: "translateY(-50%)" };
    case "center-right":
      return { top: "50%", right: inset, transform: "translateY(-50%)" };
    case "bottom-left":
      return { bottom: inset, left: inset };
    case "bottom-center":
      return { bottom: inset, left: "50%", transform: "translateX(-50%)" };
    case "bottom-right":
      return { bottom: inset, right: inset };
    case "center":
    default:
      return {
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)"
      };
  }
}

export function createHeroSlide(slide: SliderHeroSlide): HTMLElement {
  const hero = document.createElement("section");
  hero.className = "slider-hero";
  Object.assign(hero.style, {
    position: "relative",
    display: "block",
    width: "100%",
    minHeight: "150px",
    overflow: "hidden",
    color: "#fff"
  }, slide.style);

  const image = document.createElement("img");
  image.className = "slider-hero-image";
  image.src = slide.src;
  image.alt = slide.alt ?? "";
  Object.assign(image.style, {
    position: "relative",
    display: "block",
    width: "100%",
    height: "auto",
    objectFit: "cover"
  }, slide.imageStyle);
  hero.appendChild(image);

  if (slide.title || slide.text || slide.description || slide.button) {
    const content = document.createElement("div");
    content.className = "slider-hero-content";
    Object.assign(content.style, {
      position: "absolute",
      zIndex: "1",
      display: "flex",
      flexDirection: "column",
      gap: "clamp(6px, 2vw, 12px)",
      maxWidth: "90%",
      padding: "clamp(8px, 2.5vw, 20px)",
      color: "#fff",
      textShadow: "0 1px 3px rgba(0, 0, 0, 0.6)",
      ...getTextPositionStyle(slide.textPosition ?? "center"),
      ...slide.textStyle
    });

    if (slide.title) {
      const title = document.createElement("h2");
      title.className = "slider-hero-title";
      title.textContent = slide.title;
      Object.assign(title.style, {
        margin: "0",
        fontSize: "clamp(18px, 5vw, 56px)",
        lineHeight: "1.1"
      }, slide.titleStyle);
      content.appendChild(title);
    }

    if (slide.text) {
      const text = document.createElement("p");
      text.className = "slider-hero-text";
      text.textContent = slide.text;
      Object.assign(text.style, {
        margin: "0",
        fontSize: "clamp(13px, 3.8vw, 18px)"
      });
      content.appendChild(text);
    }

    if (slide.description) {
      const description = document.createElement("p");
      description.className = "slider-hero-description";
      description.textContent = slide.description;
      Object.assign(description.style, {
        margin: "0",
        fontSize: "clamp(12px, 3.4vw, 16px)",
        lineHeight: "1.4"
      }, slide.descriptionStyle);
      content.appendChild(description);
    }

    if (slide.button) {
      content.appendChild(createActionElement(
        slide.button,
        "slider-hero-button",
        {
          alignSelf: "flex-start",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "clamp(6px, 2vw, 10px) clamp(14px, 4vw, 18px)",
          border: "0",
          borderRadius: "4px",
          backgroundColor: "#fff",
          color: "#222",
          textDecoration: "none",
          textShadow: "none",
          cursor: "pointer"
        }
      ));
    }

    hero.appendChild(content);
  }

  if (slide.onClick) {
    hero.style.cursor = "pointer";
    hero.addEventListener("click", slide.onClick);
  }

  return hero;
}
