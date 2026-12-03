export type SliderArrowButtonStyle = Partial<
  Pick<
    CSSStyleDeclaration,
    | "backgroundColor"
    | "border"
    | "borderColor"
    | "borderRadius"
    | "borderStyle"
    | "borderWidth"
    | "boxShadow"
    | "height"
    | "left"
    | "opacity"
    | "outline"
    | "padding"
    | "right"
    | "width"
  >
>;

export type SliderArrowIconStyle = Partial<
  Pick<
    CSSStyleDeclaration,
    | "color"
    | "fontFamily"
    | "fontSize"
    | "fontWeight"
    | "letterSpacing"
    | "textShadow"
    | "transform"
  >
>;

export type SliderStyle = {
  [Property in keyof CSSStyleDeclaration as CSSStyleDeclaration[Property] extends string
    ? Property
    : never]?: string;
};

export interface SliderAction {
  label: string;
  href?: string;
  target?: string;
  onClick?: (event: MouseEvent) => void;
  style?: SliderStyle;
}

export interface SliderImageSlide {
  type: "image";
  src: string;
  alt?: string;
  href?: string;
  target?: string;
  onClick?: (event: MouseEvent) => void;
  style?: SliderStyle;
  imageStyle?: SliderStyle;
}

export interface SliderCardSlide {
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

export type SliderHeroTextPosition =
  | "top-left"
  | "top-center"
  | "top-right"
  | "center-left"
  | "center"
  | "center-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right";

export interface SliderHeroSlide {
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

export type SliderSlide =
  | SliderImageSlide
  | SliderCardSlide
  | SliderHeroSlide;

export interface SliderBreakpointOptions {
  slidesToShow?: number;
  slidesToScroll?: number;
  arrows?: boolean;
}

export interface SliderOptions {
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
