"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  CAROUSEL_DEFAULTS: () => CAROUSEL_DEFAULTS,
  HERO_DEFAULTS: () => HERO_DEFAULTS,
  Slider: () => Slider,
  default: () => Slider
});
module.exports = __toCommonJS(index_exports);

// src/core/Defaults.ts
var HERO_DEFAULTS = {
  slidesToShow: 1,
  slidesToScroll: 1,
  arrows: true,
  dots: true,
  infinite: true,
  autoplay: true,
  autoplayDelay: 3e3,
  pauseOnHover: true,
  swipe: true
};
var CAROUSEL_DEFAULTS = {
  slidesToShow: 4,
  slidesToScroll: 1,
  arrows: true,
  dots: true,
  infinite: false,
  autoplay: false,
  swipe: true,
  gap: 16,
  responsive: {
    640: {
      slidesToShow: 2,
      slidesToScroll: 1,
      arrows: false
    },
    1024: {
      slidesToShow: 3,
      slidesToScroll: 1,
      arrows: false
    }
  }
};

// src/utils/dom.ts
function getElement(selector) {
  if (typeof selector !== "string") {
    return selector;
  }
  const element = document.querySelector(selector);
  if (!(element instanceof HTMLElement)) {
    throw new Error(`Element with selector "${selector}" not found.`);
  }
  return element;
}

// src/autoplay/Autoplay.ts
var Autoplay = class {
  constructor(element, callback, delay, pauseOnHover) {
    this.element = element;
    this.callback = callback;
    this.delay = Math.max(1, delay);
    if (pauseOnHover) {
      this.element.addEventListener("mouseenter", this.onMouseEnter);
      this.element.addEventListener("mouseleave", this.onMouseLeave);
      this.element.addEventListener("focusin", this.onFocusIn);
      this.element.addEventListener("focusout", this.onFocusOut);
    }
    this.start();
  }
  element;
  callback;
  intervalId;
  destroyed = false;
  onMouseEnter = () => {
    this.pause();
  };
  onMouseLeave = () => {
    this.resume();
  };
  onFocusIn = () => {
    this.pause();
  };
  onFocusOut = (event) => {
    const nextTarget = event.relatedTarget;
    if (!(nextTarget instanceof Node) || !this.element.contains(nextTarget)) {
      this.resume();
    }
  };
  delay;
  start() {
    if (this.destroyed || this.intervalId !== void 0) {
      return;
    }
    this.intervalId = window.setInterval(this.callback, this.delay);
  }
  pause() {
    if (this.intervalId !== void 0) {
      window.clearInterval(this.intervalId);
      this.intervalId = void 0;
    }
  }
  resume() {
    this.start();
  }
  destroy() {
    this.destroyed = true;
    this.pause();
    this.element.removeEventListener("mouseenter", this.onMouseEnter);
    this.element.removeEventListener("mouseleave", this.onMouseLeave);
    this.element.removeEventListener("focusin", this.onFocusIn);
    this.element.removeEventListener("focusout", this.onFocusOut);
  }
};

// src/gestures/Swipe.ts
var Swipe = class {
  constructor(element, onNext, onPrevious, threshold = 40) {
    this.element = element;
    this.onNext = onNext;
    this.onPrevious = onPrevious;
    this.threshold = threshold;
    this.originalTouchAction = this.element.style.touchAction;
    this.element.style.touchAction = "pan-y";
    this.element.addEventListener("pointerdown", this.onPointerDown);
    this.element.addEventListener("pointerup", this.onPointerUp);
    this.element.addEventListener("pointercancel", this.onPointerCancel);
  }
  element;
  onNext;
  onPrevious;
  threshold;
  originalTouchAction;
  startX;
  startY;
  onPointerDown = (event) => {
    if (!event.isPrimary || event.button !== 0) {
      return;
    }
    if (event.target instanceof Element && event.target.closest("button, a, input, select, textarea")) {
      return;
    }
    this.startX = event.clientX;
    this.startY = event.clientY;
    this.element.setPointerCapture(event.pointerId);
  };
  onPointerUp = (event) => {
    if (this.startX === void 0 || this.startY === void 0) {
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
  onPointerCancel = () => {
    this.reset();
  };
  reset() {
    this.startX = void 0;
    this.startY = void 0;
  }
  destroy() {
    this.element.removeEventListener("pointerdown", this.onPointerDown);
    this.element.removeEventListener("pointerup", this.onPointerUp);
    this.element.removeEventListener("pointercancel", this.onPointerCancel);
    this.element.style.touchAction = this.originalTouchAction;
  }
};

// src/navigation/Arrows.ts
var Arrows = class {
  previousButton;
  nextButton;
  constructor(container, options, onPrevious, onNext) {
    this.previousButton = this.createButton(
      "prev",
      options,
      "Previous slide",
      "\u2039",
      onPrevious
    );
    this.nextButton = this.createButton(
      "next",
      options,
      "Next slide",
      "\u203A",
      onNext
    );
    container.append(this.previousButton, this.nextButton);
  }
  createButton(direction, options, label, glyph, onClick) {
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
      ...direction === "prev" ? { left: "0px" } : { right: "0px" },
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
  destroy() {
    this.previousButton.remove();
    this.nextButton.remove();
  }
  setVisible(visible) {
    [this.previousButton, this.nextButton].forEach((button) => {
      button.style.display = visible ? "flex" : "none";
      button.tabIndex = visible ? 0 : -1;
      button.setAttribute("aria-hidden", String(!visible));
    });
  }
};

// src/navigation/Dots.ts
var Dots = class {
  element;
  buttons = [];
  constructor(parent, slideIndexes, onSelect) {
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
  setActive(slideIndex) {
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
  destroy() {
    this.element.remove();
  }
};

// src/responsive/Responsive.ts
var Responsive = class {
  constructor(breakpoints, onChange) {
    this.breakpoints = breakpoints;
    this.onChange = onChange;
  }
  breakpoints;
  onChange;
  listening = false;
  onResize = () => {
    this.onChange(this.resolve(window.innerWidth));
  };
  start() {
    if (this.listening) {
      return;
    }
    window.addEventListener("resize", this.onResize);
    this.listening = true;
    this.onResize();
  }
  resolve(width) {
    return Object.entries(this.breakpoints).map(([breakpoint, settings]) => ({
      breakpoint: Number(breakpoint),
      settings
    })).filter(({ breakpoint }) => Number.isFinite(breakpoint) && width <= breakpoint).sort((a, b) => a.breakpoint - b.breakpoint)[0]?.settings;
  }
  destroy() {
    if (!this.listening) {
      return;
    }
    window.removeEventListener("resize", this.onResize);
    this.listening = false;
  }
};

// src/slides/Action.ts
function createActionElement(action, className, defaultStyle) {
  let element;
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
  element.addEventListener("click", (event) => {
    event.stopPropagation();
    action.onClick?.(event);
  });
  return element;
}

// src/slides/Card.ts
function createTextElement(tagName, className, text, defaults, customStyle) {
  const element = document.createElement(tagName);
  element.className = className;
  element.textContent = text;
  Object.assign(element.style, defaults, customStyle);
  return element;
}
function createCardSlide(slide) {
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
    slide.actions.forEach((action) => {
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

// src/slides/Hero.ts
function getTextPositionStyle(position) {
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
function createHeroSlide(slide) {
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

// src/slides/Image.ts
function createImageSlide(slide) {
  const wrapper = slide.href ? document.createElement("a") : document.createElement("div");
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

// src/slides/createSlide.ts
function createSlideElement(slide) {
  switch (slide.type) {
    case "image":
      return createImageSlide(slide);
    case "card":
      return createCardSlide(slide);
    case "hero":
      return createHeroSlide(slide);
    default: {
      const exhaustive = slide;
      return exhaustive;
    }
  }
}

// src/core/State.ts
var State = class {
  currentIndex = 0;
  totalSlides = 0;
  slidesToShow = 1;
  slidesToScroll = 1;
};

// src/core/Slider.ts
var Slider = class {
  options;
  container;
  track;
  viewport;
  slides = [];
  arrowsVisible = true;
  state = new State();
  dots;
  responsive;
  swipe;
  autoplay;
  arrows;
  originalSlideStyles = /* @__PURE__ */ new Map();
  originalContainerPosition = "";
  originalContainerOverflow = "";
  destroyed = false;
  constructor(target, options = {}) {
    this.container = getElement(target);
    this.originalContainerPosition = this.container.style.position;
    this.originalContainerOverflow = this.container.style.overflow;
    this.options = this.applyDefaults(options);
    this.arrowsVisible = this.options.arrows ?? false;
    this.state = new State();
    this.init();
  }
  applyDefaults(options) {
    const preset = options.sliderType === "hero" ? HERO_DEFAULTS : CAROUSEL_DEFAULTS;
    const responsive = options.responsive ? { ...preset.responsive, ...options.responsive } : preset.responsive;
    return {
      ...preset,
      ...options,
      ...responsive ? { responsive } : {}
    };
  }
  init() {
    this.createConfiguredSlides();
    this.detectSlides();
    this.createTrack();
    this.render();
    const responsiveShowsArrows = Object.values(
      this.options.responsive ?? {}
    ).some((settings) => settings.arrows);
    if (this.options.arrows || responsiveShowsArrows) {
      this.createArrows();
      this.arrows?.setVisible(this.arrowsVisible);
    }
    this.createDots();
    if (this.options.sliderType !== "hero" && this.options.responsive && Object.keys(this.options.responsive).length > 0) {
      this.responsive = new Responsive(
        this.options.responsive,
        (settings) => this.applyResponsiveSettings(settings)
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
        this.options.autoplayDelay ?? 3e3,
        this.options.pauseOnHover ?? true
      );
    }
  }
  createConfiguredSlides() {
    if (!this.options.slides) {
      return;
    }
    this.container.replaceChildren(
      ...this.options.slides.map(createSlideElement)
    );
  }
  detectSlides() {
    this.slides = Array.from(this.container.children);
    this.slides.forEach((slide) => {
      this.originalSlideStyles.set(slide, {
        flex: slide.style.flex,
        minWidth: slide.style.minWidth,
        boxSizing: slide.style.boxSizing
      });
    });
    this.state.totalSlides = this.slides.length;
    const isHero = this.options.sliderType === "hero";
    this.state.slidesToShow = isHero ? 1 : Math.max(1, Math.floor(this.options.slidesToShow || 1));
    this.state.slidesToScroll = isHero ? 1 : Math.max(1, Math.floor(this.options.slidesToScroll || 1));
  }
  createTrack() {
    this.track = document.createElement("div");
    this.track.className = "slider-track";
    this.slides.forEach((slide) => {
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
  render() {
    const slidesToShow = this.state.slidesToShow;
    const isCarousel = this.options.sliderType !== "hero";
    const gap = isCarousel ? Math.max(0, this.options.gap ?? 0) : 0;
    this.container.style.position = "relative";
    this.container.style.overflow = "hidden";
    if (this.viewport) {
      const arrowGutter = this.arrowsVisible ? 44 : 0;
      this.viewport.style.width = `calc(100% - ${arrowGutter * 2}px)`;
      this.viewport.style.margin = `0 ${arrowGutter}px`;
    }
    this.track.style.display = "flex";
    this.track.style.gap = `${gap}px`;
    this.track.style.transition = `transform ${this.options.transitionDuration || 300}ms ease`;
    const slideBasis = gap > 0 ? `calc((100% - ${gap * (slidesToShow - 1)}px) / ${slidesToShow})` : `${100 / slidesToShow}%`;
    this.slides.forEach((slide) => {
      slide.style.flex = `0 0 ${slideBasis}`;
      if (isCarousel) {
        slide.style.minWidth = "0";
      }
      slide.style.boxSizing = "border-box";
    });
  }
  getNavigationIndexes() {
    const maxIndex = Math.max(
      0,
      this.state.totalSlides - this.state.slidesToShow
    );
    const indexes = [];
    const scroll = Math.max(1, this.state.slidesToScroll);
    for (let index = 0; index <= maxIndex; index += scroll) {
      indexes.push(index);
    }
    if (indexes[indexes.length - 1] !== maxIndex) {
      indexes.push(maxIndex);
    }
    return indexes;
  }
  next() {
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
  prev() {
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
  goTo(slideIndex) {
    if (this.destroyed) {
      return;
    }
    this.state.currentIndex = slideIndex;
    this.update();
  }
  applyResponsiveSettings(settings) {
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
      this.state.currentIndex = indexes.filter((index) => index <= this.state.currentIndex).pop() ?? indexes[0] ?? 0;
    }
    this.render();
    this.update();
    this.createDots();
  }
  update() {
    const slidesToShow = this.state.slidesToShow;
    const gap = this.options.sliderType === "hero" ? 0 : Math.max(0, this.options.gap ?? 0);
    const slideWidth = (this.track.clientWidth - gap * (slidesToShow - 1)) / slidesToShow;
    const offset = this.state.currentIndex * (slideWidth + gap);
    this.track.style.transform = `translateX(-${offset}px)`;
    this.dots?.setActive(this.state.currentIndex);
  }
  createDots() {
    this.dots?.destroy();
    this.dots = void 0;
    if (!this.options.dots) {
      return;
    }
    const indexes = this.getNavigationIndexes();
    if (indexes.length < 2) {
      return;
    }
    this.dots = new Dots(this.container, indexes, (index) => this.goTo(index));
    this.dots.setActive(this.state.currentIndex);
  }
  destroy() {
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
    this.slides.forEach((slide) => {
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
  createArrows() {
    this.arrows = new Arrows(
      this.container,
      this.options,
      () => this.prev(),
      () => this.next()
    );
  }
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  CAROUSEL_DEFAULTS,
  HERO_DEFAULTS,
  Slider
});
