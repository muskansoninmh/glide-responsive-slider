export class Dots {
  private readonly element: HTMLDivElement;
  private readonly buttons: Array<{
    button: HTMLButtonElement;
    slideIndex: number;
  }> = [];

  constructor(
    parent: HTMLElement,
    slideIndexes: number[],
    onSelect: (slideIndex: number) => void
  ) {
    this.element = document.createElement("div");
    this.element.className = "slider-dots";
    this.element.setAttribute("role", "group");
    this.element.setAttribute("aria-label", "Choose slide");
    Object.assign(this.element.style, {
      position: "absolute",
      left: "50%",
      bottom: "12px",
      transform: "translateX(-50%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "8px",
      zIndex: "1000"
    });

    slideIndexes.forEach((slideIndex, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "slider-dot";
      button.setAttribute("aria-label", `Go to slide ${slideIndex + 1}`);
      Object.assign(button.style, {
        width: "10px",
        height: "10px",
        padding: "0",
        border: "0",
        borderRadius: "50%",
        backgroundColor: "rgba(119, 119, 119, 0.45)",
        cursor: "pointer"
      });
      button.addEventListener("click", () => onSelect(slideIndex));
      this.buttons.push({ button, slideIndex });
      this.element.appendChild(button);
      if (index === 0) {
        button.setAttribute("aria-current", "true");
      }
    });

    parent.appendChild(this.element);
  }

  public setActive(slideIndex: number): void {
    this.buttons.forEach(({ button, slideIndex: buttonSlideIndex }) => {
      const isActive = buttonSlideIndex === slideIndex;
      if (isActive) {
        button.setAttribute("aria-current", "true");
        button.style.backgroundColor = "#777";
      } else {
        button.removeAttribute("aria-current");
        button.style.backgroundColor = "rgba(119, 119, 119, 0.45)";
      }
    });
  }

  public destroy(): void {
    this.element.remove();
  }
}
