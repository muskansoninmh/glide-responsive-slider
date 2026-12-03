import { CAROUSEL_DEFAULTS, HERO_DEFAULTS } from "./Defaults";
import { getElement } from "../utils/dom";
import { Autoplay } from "../autoplay/Autoplay";
import { Swipe } from "../gestures/Swipe";
import { Arrows } from "../navigation/Arrows";
import { Dots } from "../navigation/Dots";
import { Responsive } from "../responsive/Responsive";
import { createSlideElement } from "../slides/createSlide";
import type {
  SliderBreakpointOptions,
  SliderOptions
} from "../types/slider.types";
import { State } from "./State";

export default class Slider {
  private options: SliderOptions;
  private container: HTMLElement;
  private track!: HTMLElement;
  private viewport?: HTMLElement;
  private slides: HTMLElement[] = [];
  private arrowsVisible = true;

  private state: State = new State();
  private dots: Dots | undefined;
  private responsive: Responsive | undefined;
  private swipe: Swipe | undefined;
  private autoplay: Autoplay | undefined;
  private arrows: Arrows | undefined;
  private readonly originalSlideStyles = new Map<
    HTMLElement,
    { flex: string; minWidth: string; boxSizing: string }
  >();
  private originalContainerPosition = "";
  private originalContainerOverflow = "";
  private destroyed = false;

  constructor(target: string | HTMLElement, options: SliderOptions = {}) {
    this.container = getElement(target);
    this.originalContainerPosition = this.container.style.position;
    this.originalContainerOverflow = this.container.style.overflow;
    this.options = this.applyDefaults(options);
    this.arrowsVisible = this.options.arrows ?? false;
    this.state = new State();

    this.init();
  }

  private applyDefaults(options: SliderOptions): SliderOptions {
    const preset = options.sliderType === "hero" ? HERO_DEFAULTS : CAROUSEL_DEFAULTS;
    const responsive = options.responsive
      ? { ...preset.responsive, ...options.responsive }
      : preset.responsive;

    return {
      ...preset,
      ...options,
      ...(responsive ? { responsive } : {})
    };
  }

  private init(): void {
    this.createConfiguredSlides();
    this.detectSlides();
    this.createTrack();
    this.render();
    const responsiveShowsArrows = Object.values(
      this.options.responsive ?? {}
    ).some(settings => settings.arrows);
    if (this.options.arrows || responsiveShowsArrows) {
      this.createArrows();
      this.arrows?.setVisible(this.arrowsVisible);
    }
    this.createDots();

    if (
      this.options.sliderType !== "hero" &&
      this.options.responsive &&
      Object.keys(this.options.responsive).length > 0
    ) {
      this.responsive = new Responsive(
        this.options.responsive,
        settings => this.applyResponsiveSettings(settings)
      );
      this.responsive.start();
    }

    if (this.options.swipe) {
      this.swipe = new Swipe(this.track, () => this.next(), () => this.prev());
    }

    if (this.options.autoplay && this.state.totalSlides > this.state.slidesToShow) {
      this.autoplay = new Autoplay(
        this.container,
        () => this.next(),
        this.options.autoplayDelay ?? 3000,
        this.options.pauseOnHover ?? true
      );
    }
  }

  private createConfiguredSlides(): void {
    if (!this.options.slides) {
      return;
    }

    this.container.replaceChildren(
      ...this.options.slides.map(createSlideElement)
    );
  }

  private detectSlides(): void {
    this.slides = Array.from(this.container.children) as HTMLElement[];
    this.slides.forEach(slide => {
      this.originalSlideStyles.set(slide, {
        flex: slide.style.flex,
        minWidth: slide.style.minWidth,
        boxSizing: slide.style.boxSizing
      });
    });
    this.state.totalSlides = this.slides.length;
    const isHero = this.options.sliderType === "hero";
    this.state.slidesToShow = isHero
      ? 1
      : Math.max(1, Math.floor(this.options.slidesToShow || 1));
    this.state.slidesToScroll = isHero
      ? 1
      : Math.max(1, Math.floor(this.options.slidesToScroll || 1));
  }

  private createTrack() {
    this.track =
      document.createElement("div");

    this.track.className =
      "slider-track";

    this.slides.forEach(slide => {
      this.track.appendChild(slide);
    });

    if (this.options.sliderType !== "hero") {
      const arrowGutter = this.arrowsVisible ? 44 : 0;
      this.viewport = document.createElement("div");
      this.viewport.className = "slider-viewport";
      this.viewport.style.width = `calc(100% - ${arrowGutter * 2}px)`;
      this.viewport.style.margin = `0 ${arrowGutter}px`;
      this.viewport.style.boxSizing = "border-box";
      this.viewport.style.overflow = "hidden";
      this.viewport.appendChild(this.track);
      this.container.appendChild(this.viewport);
      return;
    }

    this.container.appendChild(this.track);
  }

  private render() {
    const slidesToShow = this.state.slidesToShow;
    const isCarousel = this.options.sliderType !== "hero";
    const gap = isCarousel
      ? Math.max(0, this.options.gap ?? 0)
      : 0;

    this.container.style.position =
      "relative";
    this.container.style.overflow =
      "hidden";

    if (this.viewport) {
      const arrowGutter = this.arrowsVisible ? 44 : 0;
      this.viewport.style.width = `calc(100% - ${arrowGutter * 2}px)`;
      this.viewport.style.margin = `0 ${arrowGutter}px`;
    }

    this.track.style.display =
      "flex";
    this.track.style.gap =
      `${gap}px`;

    this.track.style.transition =
      `transform ${this.options.transitionDuration || 300}ms ease`;

    const slideBasis = gap > 0
      ? `calc((100% - ${gap * (slidesToShow - 1)}px) / ${slidesToShow})`
      : `${100 / slidesToShow}%`;

    this.slides.forEach(slide => {
      slide.style.flex =
        `0 0 ${slideBasis}`;
      if (isCarousel) {
        slide.style.minWidth = "0";
      }
      slide.style.boxSizing =
        "border-box";
    });
  }

  private getNavigationIndexes(): number[] {
    const maxIndex = Math.max(
      0,
      this.state.totalSlides - this.state.slidesToShow
    );
    const indexes: number[] = [];
    const scroll = Math.max(1, this.state.slidesToScroll);

    for (let index = 0; index <= maxIndex; index += scroll) {
      indexes.push(index);
    }

    if (indexes[indexes.length - 1] !== maxIndex) {
      indexes.push(maxIndex);
    }

    return indexes;
  }

  public next(): void {
    if (this.destroyed) {
      return;
    }

    const indexes = this.getNavigationIndexes();
    const currentPosition = indexes.indexOf(this.state.currentIndex);
    const nextPosition = currentPosition + 1;

    if (nextPosition >= indexes.length) {
      if (!this.options.infinite) {
        return;
      }
      this.state.currentIndex = indexes[0] ?? 0;
    } else {
      this.state.currentIndex = indexes[nextPosition] ?? 0;
    }

    this.update();
  }

  public prev(): void {
    if (this.destroyed) {
      return;
    }

    const indexes = this.getNavigationIndexes();
    const currentPosition = indexes.indexOf(this.state.currentIndex);

    if (currentPosition <= 0) {
      if (!this.options.infinite) {
        return;
      }
      this.state.currentIndex = indexes[indexes.length - 1] ?? 0;
    } else {
      this.state.currentIndex = indexes[currentPosition - 1] ?? 0;
    }

    this.update();
  }

  private goTo(slideIndex: number): void {
    if (this.destroyed) {
      return;
    }
    this.state.currentIndex = slideIndex;
    this.update();
  }

  private applyResponsiveSettings(
    settings: SliderBreakpointOptions | undefined
  ): void {
    if (this.destroyed || this.options.sliderType === "hero") {
      return;
    }

    this.state.slidesToShow = Math.max(
      1,
      Math.floor(settings?.slidesToShow ?? this.options.slidesToShow ?? 1)
    );
    this.state.slidesToScroll = Math.max(
      1,
      Math.floor(settings?.slidesToScroll ?? this.options.slidesToScroll ?? 1)
    );
    this.arrowsVisible = settings?.arrows ?? this.options.arrows ?? false;
    this.arrows?.setVisible(this.arrowsVisible);

    const indexes = this.getNavigationIndexes();
    if (!indexes.includes(this.state.currentIndex)) {
      this.state.currentIndex =
        indexes.filter(index => index <= this.state.currentIndex).pop() ??
        indexes[0] ??
        0;
    }

    this.render();
    this.update();
    this.createDots();
  }

  private update() {
    const slidesToShow = this.state.slidesToShow;
    const gap = this.options.sliderType === "hero"
      ? 0
      : Math.max(0, this.options.gap ?? 0);
    const slideWidth =
      (this.track.clientWidth - gap * (slidesToShow - 1)) /
      slidesToShow;
    const offset =
      this.state.currentIndex * (slideWidth + gap);

    this.track.style.transform =
      `translateX(-${offset}px)`;
    this.dots?.setActive(this.state.currentIndex);
  }

  private createDots(): void {
    this.dots?.destroy();
    this.dots = undefined;

    if (!this.options.dots) {
      return;
    }

    const indexes = this.getNavigationIndexes();
    if (indexes.length < 2) {
      return;
    }

    this.dots = new Dots(this.container, indexes, index => this.goTo(index));
    this.dots.setActive(this.state.currentIndex);
  }

  public destroy(): void {
    if (this.destroyed) {
      return;
    }
    this.destroyed = true;
    this.autoplay?.destroy();
    this.responsive?.destroy();
    this.swipe?.destroy();
    this.dots?.destroy();
    this.arrows?.destroy();

    const insertionPoint = this.viewport ?? this.track;
    this.slides.forEach(slide => {
      const originalStyles = this.originalSlideStyles.get(slide);
      if (originalStyles) {
        slide.style.flex = originalStyles.flex;
        slide.style.minWidth = originalStyles.minWidth;
        slide.style.boxSizing = originalStyles.boxSizing;
      }
      this.container.insertBefore(slide, insertionPoint);
    });

    this.viewport?.remove();
    this.track.remove();
    this.container.style.position = this.originalContainerPosition;
    this.container.style.overflow = this.originalContainerOverflow;
  }

  private createArrows() {
    this.arrows = new Arrows(
      this.container,
      this.options,
      () => this.prev(),
      () => this.next()
    );
  }
}

