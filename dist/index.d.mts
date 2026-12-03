type SliderArrowButtonStyle = Partial<Pick<CSSStyleDeclaration, "backgroundColor" | "border" | "borderColor" | "borderRadius" | "borderStyle" | "borderWidth" | "boxShadow" | "height" | "left" | "opacity" | "outline" | "padding" | "right" | "width">>;
type SliderArrowIconStyle = Partial<Pick<CSSStyleDeclaration, "color" | "fontFamily" | "fontSize" | "fontWeight" | "letterSpacing" | "textShadow" | "transform">>;
type SliderStyle = {
    [Property in keyof CSSStyleDeclaration as CSSStyleDeclaration[Property] extends string ? Property : never]?: string;
};
interface SliderAction {
    label: string;
    href?: string;
    target?: string;
    onClick?: (event: MouseEvent) => void;
    style?: SliderStyle;
}
interface SliderImageSlide {
    type: "image";
    src: string;
    alt?: string;
    href?: string;
    target?: string;
    onClick?: (event: MouseEvent) => void;
    style?: SliderStyle;
    imageStyle?: SliderStyle;
}
interface SliderCardSlide {
    type: "card";
    image?: string;
    imageAlt?: string;
    /** Defaults to a responsive fixed-height crop; set objectFit/objectPosition to customize. */
    imageStyle?: SliderStyle;
    header?: string;
    title?: string;
    description?: string;
    footer?: string;
    /** Footer text alignment; defaults to left. */
    footerAlign?: "left" | "center" | "right";
    actions?: SliderAction[];
    onClick?: (event: MouseEvent) => void;
    style?: SliderStyle;
    contentStyle?: SliderStyle;
    headerStyle?: SliderStyle;
    titleStyle?: SliderStyle;
    descriptionStyle?: SliderStyle;
    footerStyle?: SliderStyle;
    actionsStyle?: SliderStyle;
    actionStyle?: SliderStyle;
}
type SliderHeroTextPosition = "top-left" | "top-center" | "top-right" | "center-left" | "center" | "center-right" | "bottom-left" | "bottom-center" | "bottom-right";
interface SliderHeroSlide {
    type: "hero";
    src: string;
    alt?: string;
    title?: string;
    text?: string;
    description?: string;
    textPosition?: SliderHeroTextPosition;
    onClick?: (event: MouseEvent) => void;
    button?: SliderAction;
    style?: SliderStyle;
    /** Defaults to full width with its original aspect ratio; set height/objectFit to customize. */
    imageStyle?: SliderStyle;
    textStyle?: SliderStyle;
    titleStyle?: SliderStyle;
    descriptionStyle?: SliderStyle;
}
type SliderSlide = SliderImageSlide | SliderCardSlide | SliderHeroSlide;
interface SliderBreakpointOptions {
    slidesToShow?: number;
    slidesToScroll?: number;
    arrows?: boolean;
}
interface SliderOptions {
    sliderType?: "hero" | "carousel";
    /** Data-driven slides; when provided, replaces existing container children. */
    slides?: SliderSlide[];
    slidesToShow?: number;
    slidesToScroll?: number;
    gap?: number;
    arrows?: boolean;
    /** Color for both arrow icons. Defaults to gray. */
    arrowColor?: string;
    /** Overrides the arrow button appearance. */
    arrowButtonStyle?: SliderArrowButtonStyle;
    /** Overrides the arrow glyph appearance. */
    arrowIconStyle?: SliderArrowIconStyle;
    dots?: boolean;
    infinite?: boolean;
    autoplay?: boolean;
    autoplayDelay?: number;
    transitionDuration?: number;
    pauseOnHover?: boolean;
    swipe?: boolean;
    /** Max-width breakpoints; the closest matching breakpoint overrides carousel settings. */
    responsive?: Record<number, SliderBreakpointOptions>;
}

declare class Slider {
    private options;
    private container;
    private track;
    private viewport?;
    private slides;
    private arrowsVisible;
    private state;
    private dots;
    private responsive;
    private swipe;
    private autoplay;
    private arrows;
    private readonly originalSlideStyles;
    private originalContainerPosition;
    private originalContainerOverflow;
    private destroyed;
    constructor(target: string | HTMLElement, options?: SliderOptions);
    private applyDefaults;
    private init;
    private createConfiguredSlides;
    private detectSlides;
    private createTrack;
    private render;
    private getNavigationIndexes;
    next(): void;
    prev(): void;
    private goTo;
    private applyResponsiveSettings;
    private update;
    private createDots;
    destroy(): void;
    private createArrows;
}

declare const HERO_DEFAULTS: SliderOptions;
declare const CAROUSEL_DEFAULTS: SliderOptions;

export { CAROUSEL_DEFAULTS, HERO_DEFAULTS, Slider, Slider as default };
export type { SliderAction, SliderArrowButtonStyle, SliderArrowIconStyle, SliderBreakpointOptions, SliderCardSlide, SliderHeroSlide, SliderHeroTextPosition, SliderImageSlide, SliderOptions, SliderSlide, SliderStyle };
