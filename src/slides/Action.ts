import type { SliderAction, SliderStyle } from "../types/slider.types";

export function createActionElement(
  action: SliderAction,
  className: string,
  defaultStyle: SliderStyle
): HTMLAnchorElement | HTMLButtonElement {
  let element: HTMLAnchorElement | HTMLButtonElement;

  if (action.href) {
    const anchor = document.createElement("a");
    anchor.href = action.href;
    if (action.target) {
      anchor.target = action.target;
      if (action.target === "_blank") {
        anchor.rel = "noopener noreferrer";
      }
    }
    element = anchor;
  } else {
    const button = document.createElement("button");
    button.type = "button";
    element = button;
  }

  element.className = className;
  element.textContent = action.label;

  Object.assign(element.style, defaultStyle, action.style);
  element.addEventListener("click", event => {
    event.stopPropagation();
    action.onClick?.(event);
  });

  return element;
}
