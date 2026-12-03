import { Component } from "@angular/core";
import type {
  SliderHeroSlide,
  SliderOptions,
  SliderSlide
} from "glide-responsive-slider";
import { landscapeImages } from "../../shared/landscapeImages.js";
import { GlideSliderComponent } from "./glide-slider.component";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [GlideSliderComponent],
  template: `
    <main>
      <h1>Glide Responsive Slider</h1>
      <p>Angular consumer demo using the framework-independent Slider API.</p>
      <h2>Carousel</h2>
      <glide-slider [options]="carouselOptions"></glide-slider>
      <h2>Hero slider</h2>
      <glide-slider [options]="heroOptions"></glide-slider>
    </main>
  `
})
export class AppComponent {
  private readonly cardImageStyle = { objectPosition: "70% center" };

  private readonly slides: SliderSlide[] = [
    {
      type: "card",
      image: landscapeImages[0],
      imageStyle: this.cardImageStyle,
      imageAlt: "Illustrated mountain landscape",
      title: "Framework agnostic",
      description: "Use the same slider package from React, Angular, or vanilla JavaScript.",
      actions: [{ label: "Explore", onClick: () => console.log("Angular action clicked") }]
    },
    {
      type: "card",
      image: landscapeImages[1],
      imageStyle: this.cardImageStyle,
      imageAlt: "Illustrated purple mountain landscape",
      title: "Typed slide data",
      description: "Create cards with images, descriptions, and custom actions."
    },
    {
      type: "card",
      image: landscapeImages[2],
      imageStyle: this.cardImageStyle,
      imageAlt: "Illustrated green mountain landscape",
      title: "Responsive controls",
      description: "Try the arrows, dots, and swipe-enabled carousel."
    },
    {
      type: "card",
      image: landscapeImages[3],
      imageStyle: this.cardImageStyle,
      imageAlt: "Illustrated sunset mountain landscape",
      title: "More slides",
      description: "Advance the slider to reveal the fourth card."
    }
  ];

  private readonly heroSlides: SliderHeroSlide[] = [
    {
      type: "hero",
      src: landscapeImages[0],
      alt: "Illustrated mountain landscape",
      title: "Explore the outdoors",
      description: "A hero slider with customizable text, position, and actions.",
      textPosition: "bottom-left",
      button: {
        label: "Explore",
        onClick: () => console.log("Angular hero action clicked")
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
        onClick: () => console.log("Second Angular hero action clicked")
      }
    }
  ];

  readonly carouselOptions: SliderOptions = {
    sliderType: "carousel",
    slides: this.slides,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: true,
    dots: true,
    swipe: true
  };

  readonly heroOptions: SliderOptions = {
    sliderType: "hero",
    slides: this.heroSlides,
    arrows: true,
    dots: true,
    swipe: true,
    autoplayDelay: 5000
  };
}
