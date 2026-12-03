export class Swipe {
  private readonly originalTouchAction: string;
  private startX: number | undefined;
  private startY: number | undefined;

  private readonly onPointerDown = (event: PointerEvent): void => {
    if (!event.isPrimary || event.button !== 0) {
      return;
    }

    if (
      event.target instanceof Element &&
      event.target.closest("button, a, input, select, textarea")
    ) {
      return;
    }

    this.startX = event.clientX;
    this.startY = event.clientY;
    this.element.setPointerCapture(event.pointerId);
  };

  private readonly onPointerUp = (event: PointerEvent): void => {
    if (this.startX === undefined || this.startY === undefined) {
      return;
    }

    const deltaX = event.clientX - this.startX;
    const deltaY = event.clientY - this.startY;
    this.reset();

    if (Math.abs(deltaX) < this.threshold || Math.abs(deltaX) <= Math.abs(deltaY)) {
      return;
    }

    if (deltaX < 0) {
      this.onNext();
    } else {
      this.onPrevious();
    }
  };

  private readonly onPointerCancel = (): void => {
    this.reset();
  };

  constructor(
    private readonly element: HTMLElement,
    private readonly onNext: () => void,
    private readonly onPrevious: () => void,
    private readonly threshold = 40
  ) {
    this.originalTouchAction = this.element.style.touchAction;
    this.element.style.touchAction = "pan-y";
    this.element.addEventListener("pointerdown", this.onPointerDown);
    this.element.addEventListener("pointerup", this.onPointerUp);
    this.element.addEventListener("pointercancel", this.onPointerCancel);
  }

  private reset(): void {
    this.startX = undefined;
    this.startY = undefined;
  }

  public destroy(): void {
    this.element.removeEventListener("pointerdown", this.onPointerDown);
    this.element.removeEventListener("pointerup", this.onPointerUp);
    this.element.removeEventListener("pointercancel", this.onPointerCancel);
    this.element.style.touchAction = this.originalTouchAction;
  }
}
