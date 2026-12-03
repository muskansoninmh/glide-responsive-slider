import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import type {
  SliderHeroSlide,
  SliderOptions,
  SliderSlide
} from "glide-responsive-slider";
import { landscapeImages } from "../../shared/landscapeImages.js";
import { GlideSlider } from "./GlideSlider";
import "./style.css";

const cardImageStyle = { objectPosition: "70% center" };

const slides: SliderSlide[] = [
  {
    type: "card",
    image: landscapeImages[0],
    imageStyle: cardImageStyle,
    imageAlt: "Illustrated mountain landscape",
    title: "Framework agnostic",
    description: "Use the same slider package from React, Angular, or vanilla JavaScript.",
    actions: [{ label: "Explore", onClick: () => alert("React action clicked") }]
  },
  {
    type: "card",
    image: landscapeImages[1],
    imageStyle: cardImageStyle,
    imageAlt: "Illustrated purple mountain landscape",
    title: "Typed slide data",
    description: "Create cards with images, descriptions, and custom actions.",
    actions: [{ label: "Learn more", onClick: () => alert("Second card clicked") }]
  },
  {
    type: "card",
    image: landscapeImages[2],
    imageStyle: cardImageStyle,
    imageAlt: "Illustrated green mountain landscape",
    title: "Responsive controls",
    description: "Try the arrows, dots, and swipe-enabled carousel.",
    actions: [{ label: "See details", onClick: () => alert("Third card clicked") }]
  },
  {
    type: "card",
    image: landscapeImages[3],
    imageStyle: cardImageStyle,
    imageAlt: "Illustrated sunset mountain landscape",
    title: "More slides",
    description: "The next item becomes visible when you advance the slider.",
    actions: [{ label: "Continue", onClick: () => alert("Fourth card clicked") }]
  }
];

const heroSlides: SliderHeroSlide[] = [
  {
    type: "hero",
    src: landscapeImages[0],
    alt: "Illustrated mountain landscape",
    title: "Explore the outdoors",
    description: "A hero slider with customizable text, position, and actions.",
    textPosition: "bottom-left",
    button: {
      label: "Explore",
      onClick: () => console.log("React hero action clicked")
    }
  },
  {
    type: "hero",
    src: landscapeImages[3],
    alt: "Illustrated sunset mountain landscape",
    title: "Find your next view",
    description: "Hero slides advance one at a time.",
    textPosition: "center",
    button: {
      label: "Discover",
      onClick: () => console.log("Second React hero action clicked")
    }
  }
];

const carouselOptions: SliderOptions = {
  sliderType: "carousel",
  slides,
  slidesToShow: 4,
  slidesToScroll: 1,
  arrows: true,
  dots: true,
  swipe: true
};

const heroOptions: SliderOptions = {
  sliderType: "hero",
  slides: heroSlides,
  arrows: true,
  dots: true,
  swipe: true,
  autoplayDelay: 5000
};

function SliderDemo() {
  return (
    <main>
      <h1>Glide Responsive Slider</h1>
      <p>React consumer demo using the framework-independent Slider API.</p>
      <h2>Carousel</h2>
      <GlideSlider options={carouselOptions} />
      <h2>Hero slider</h2>
      <GlideSlider options={heroOptions} />
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SliderDemo />
  </StrictMode>
);
