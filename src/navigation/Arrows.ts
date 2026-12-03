import type { SliderOptions } from "../types/slider.types";

export class Arrows {
  private readonly previousButton: HTMLButtonElement;
  private readonly nextButton: HTMLButtonElement;

  constructor(
    container: HTMLElement,
    options: SliderOptions,
    onPrevious: () => void,
    onNext: () => void
  ) {
    this.previousButton = this.createButton(
      "prev",
      options,
      "Previous slide",
      "‹",
      onPrevious
    );
    this.nextButton = this.createButton(
      "next",
      options,
      "Next slide",
      "›",
      onNext
    );

    container.append(this.previousButton, this.nextButton);
  }

  private createButton(
    direction: "prev" | "next",
    options: SliderOptions,
    label: string,
    glyph: string,
    onClick: () => void
  ): HTMLButtonElement {
    const button = document.createElement("button");
    const icon = document.createElement("span");

    button.type = "button";
    button.className = `slider-${direction}`;
    button.setAttribute("aria-label", label);
    icon.textContent = glyph;
    Object.assign(icon.style, {
      display: "inline-block",
      transform: "scaleY(1.8) scaleX(1.4)",
      textShadow: "1px 1px 1px rgba(0, 0, 0, 0.35)",
      color: options.arrowColor ?? "#777",
      ...options.arrowIconStyle
    });
    button.appendChild(icon);

    Object.assign(button.style, {
      position: "absolute",
      ...(direction === "prev"
        ? { left: "0px" }
        : { right: "0px" }),
      top: "50%",
      transform: "translateY(-50%)",
      zIndex: "1000",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      width: "44px",
      height: "60px",
      padding: "0",
      border: "none",
      backgroundColor: "transparent",
      color: "#777",
      fontSize: "30px",
      lineHeight: "1",
      fontWeight: "400",
      cursor: "pointer",
      ...options.arrowButtonStyle
    });
    button.addEventListener("click", onClick);

    return button;
  }

  public destroy(): void {
    this.previousButton.remove();
    this.nextButton.remove();
  }

  public setVisible(visible: boolean): void {
    [this.previousButton, this.nextButton].forEach(button => {
      button.style.display = visible ? "flex" : "none";
      button.tabIndex = visible ? 0 : -1;
      button.setAttribute("aria-hidden", String(!visible));
    });
  }
}
