export class Autoplay {
  private intervalId: number | undefined;
  private destroyed = false;

  private readonly onMouseEnter = (): void => {
    this.pause();
  };

  private readonly onMouseLeave = (): void => {
    this.resume();
  };

  private readonly onFocusIn = (): void => {
    this.pause();
  };

  private readonly onFocusOut = (event: FocusEvent): void => {
    const nextTarget = event.relatedTarget;
    if (!(nextTarget instanceof Node) || !this.element.contains(nextTarget)) {
      this.resume();
    }
  };

  constructor(
    private readonly element: HTMLElement,
    private readonly callback: () => void,
    delay: number,
    pauseOnHover: boolean
  ) {
    this.delay = Math.max(1, delay);

    if (pauseOnHover) {
      this.element.addEventListener("mouseenter", this.onMouseEnter);
      this.element.addEventListener("mouseleave", this.onMouseLeave);
      this.element.addEventListener("focusin", this.onFocusIn);
      this.element.addEventListener("focusout", this.onFocusOut);
    }

    this.start();
  }

  private readonly delay: number;

  private start(): void {
    if (this.destroyed || this.intervalId !== undefined) {
      return;
    }
    this.intervalId = window.setInterval(this.callback, this.delay);
  }

  private pause(): void {
    if (this.intervalId !== undefined) {
      window.clearInterval(this.intervalId);
      this.intervalId = undefined;
    }
  }

  private resume(): void {
    this.start();
  }

  public destroy(): void {
    this.destroyed = true;
    this.pause();
    this.element.removeEventListener("mouseenter", this.onMouseEnter);
    this.element.removeEventListener("mouseleave", this.onMouseLeave);
    this.element.removeEventListener("focusin", this.onFocusIn);
    this.element.removeEventListener("focusout", this.onFocusOut);
  }
}
