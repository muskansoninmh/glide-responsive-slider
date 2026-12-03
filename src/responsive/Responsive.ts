import type { SliderBreakpointOptions } from "../types/slider.types";

export class Responsive {
  private listening = false;

  private readonly onResize = (): void => {
    this.onChange(this.resolve(window.innerWidth));
  };

  constructor(
    private readonly breakpoints: Record<number, SliderBreakpointOptions>,
    private readonly onChange: (settings: SliderBreakpointOptions | undefined) => void
  ) {}

  public start(): void {
    if (this.listening) {
      return;
    }

    window.addEventListener("resize", this.onResize);
    this.listening = true;
    this.onResize();
  }

  private resolve(width: number): SliderBreakpointOptions | undefined {
    return Object.entries(this.breakpoints)
      .map(([breakpoint, settings]) => ({
        breakpoint: Number(breakpoint),
        settings
      }))
      .filter(({ breakpoint }) => Number.isFinite(breakpoint) && width <= breakpoint)
      .sort((a, b) => a.breakpoint - b.breakpoint)[0]?.settings;
  }

  public destroy(): void {
    if (!this.listening) {
      return;
    }

    window.removeEventListener("resize", this.onResize);
    this.listening = false;
  }
}
