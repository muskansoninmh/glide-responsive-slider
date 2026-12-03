import { createActionElement } from "./Action";
import type { SliderCardSlide, SliderStyle } from "../types/slider.types";

function createTextElement(
  tagName: "h3" | "p" | "header" | "footer",
  className: string,
  text: string,
  defaults: SliderStyle,
  customStyle?: SliderStyle
): HTMLElement {
  const element = document.createElement(tagName);
  element.className = className;
  element.textContent = text;
  Object.assign(element.style, defaults, customStyle);
  return element;
}

export function createCardSlide(slide: SliderCardSlide): HTMLElement {
  const card = document.createElement("article");
  card.className = "slider-card";
  card.setAttribute("role", "group");
  Object.assign(card.style, {
    display: "flex",
    flexDirection: "column",
    gap: "0",
    width: "100%",
    minHeight: "220px",
    boxSizing: "border-box",
    padding: "0",
    overflow: "hidden",
    border: "1px solid #e2e2e2",
    borderRadius: "10px",
    backgroundColor: "#fff",
    color: "#222",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)"
  }, slide.style);

  const content = document.createElement("div");
  content.className = "slider-card-content";
  Object.assign(content.style, {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    width: "100%",
    flex: "1",
    boxSizing: "border-box",
    padding: "clamp(8px, 2.2vw, 20px) clamp(12px, 3.5vw, 20px) clamp(4px, 1.5vw, 20px)"
  }, slide.contentStyle);

  if (slide.image) {
    const image = document.createElement("img");
    image.className = "slider-card-image";
    image.src = slide.image;
    image.alt = slide.imageAlt ?? "";
    Object.assign(image.style, {
      display: "block",
      width: "100%",
      height: "clamp(110px, min(35vw, 24vh), 160px)",
      objectFit: "cover"
    }, slide.imageStyle);
    card.appendChild(image);
  }

  if (slide.header) {
    content.appendChild(createTextElement(
      "header",
      "slider-card-header",
      slide.header,
      { fontSize: "14px", fontWeight: "600", color: "#666" },
      slide.headerStyle
    ));
  }

  if (slide.title) {
    const title = createTextElement(
      "h3",
      "slider-card-title",
      slide.title,
      { margin: "0", fontSize: "clamp(14px, 3.8vw, 20px)", lineHeight: "1.3" },
      slide.titleStyle
    );
    content.appendChild(title);
  }

  if (slide.description) {
    content.appendChild(createTextElement(
      "p",
      "slider-card-description",
      slide.description,
      {
        margin: "0",
        color: "#555",
        fontSize: "clamp(11px, 3vw, 16px)",
        lineHeight: "1.5"
      },
      slide.descriptionStyle
    ));
  }

  if (slide.actions?.length) {
    const actions = document.createElement("div");
    actions.className = "slider-card-actions";
    const actionJustification = {
      left: "flex-start",
      center: "center",
      right: "flex-end"
    }[slide.footerAlign ?? "left"];
    Object.assign(actions.style, {
      display: "flex",
      flexWrap: "wrap",
      alignItems: "center",
      justifyContent: actionJustification,
      gap: "8px"
    }, slide.actionsStyle);

    slide.actions.forEach(action => {
      actions.appendChild(createActionElement(
        action,
        "slider-card-action",
        {
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "8px 12px",
          border: "1px solid #555",
          borderRadius: "4px",
          backgroundColor: "#333",
          color: "#fff",
          textDecoration: "none",
          cursor: "pointer",
          ...slide.actionStyle
        }
      ));
    });

    content.appendChild(actions);
  }

  if (slide.footer) {
    const footer = createTextElement(
      "footer",
      "slider-card-footer",
      slide.footer,
      {
        marginTop: "auto",
        paddingTop: "12px",
        color: "#666",
        fontSize: "13px",
        textAlign: slide.footerAlign ?? "left"
      },
      slide.footerStyle
    );
    content.appendChild(footer);
  }

  if (content.childElementCount > 0) {
    card.appendChild(content);
  }

  if (slide.onClick) {
    card.style.cursor = "pointer";
    card.addEventListener("click", slide.onClick);
  }

  return card;
}
