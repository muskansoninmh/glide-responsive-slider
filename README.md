# glide-responsive-slider

A framework-agnostic, TypeScript-friendly slider for hero slides and image or
card carousels.

## Install

```sh
npm install glide-responsive-slider
```

## Basic usage

Create a container in your page:

```html
<div id="hero"></div>
```

Then create a slider and provide its slides:

```ts
import Slider from "glide-responsive-slider";

const hero = new Slider("#hero", {
  sliderType: "hero",
  slides: [
    {
      type: "hero",
      src: "/images/mountains.jpg",
      alt: "Mountain range at sunrise",
      title: "Find your next view",
      description: "Explore places worth discovering.",
      textPosition: "bottom-left",
      button: {
        label: "Explore",
        href: "/destinations"
      }
    }
  ]
});
```

The target can be a CSS selector or an `HTMLElement`. Keep the returned slider
instance if you need to call `next()`, `prev()`, or `destroy()`.

## Hero slides

Hero slides show one full-width image at a time. Text and buttons are optional;
the content has no background fill by default, so it remains transparent over
the image. Use `textStyle` to add a background only if you want one.

```ts
new Slider("#hero", {
  sliderType: "hero",
  slides: [
    {
      type: "hero",
      src: "/images/coast.jpg",
      alt: "Coastline at sunset",
      title: "A quieter escape",
      text: "Take the scenic route.",
      textPosition: "center",
      button: { label: "View trips", href: "/trips" }
    },
    {
      type: "hero",
      src: "/images/forest.jpg",
      title: "Into the wild",
      description: "Find a trail for your next weekend.",
      textPosition: "bottom-left"
    }
  ],
  arrows: true,
  dots: true,
  autoplay: true,
  autoplayDelay: 4000
});
```

Supported `textPosition` values are `top-left`, `top-center`, `top-right`,
`center-left`, `center`, `center-right`, `bottom-left`, `bottom-center`, and
`bottom-right`.

## Card carousel

Use `type: "card"` for slides with optional images, headings, descriptions,
footers, and actions:

```ts
new Slider("#cards", {
  sliderType: "carousel",
  slidesToShow: 4,
  slidesToScroll: 1,
  gap: 16,
  slides: [
    {
      type: "card",
      image: "/images/lake.jpg",
      imageAlt: "Lake surrounded by mountains",
      header: "DESTINATIONS",
      title: "Mountain lakes",
      description: "A few days away can change your perspective.",
      actions: [{ label: "Discover", href: "/destinations/lakes" }]
    },
    {
      type: "card",
      title: "Build a card without an image",
      description: "Card fields are optional.",
      footer: "Updated this week"
    }
  ],
  responsive: {
    640: { slidesToShow: 1, arrows: false },
    1024: { slidesToShow: 3, arrows: false }
  }
});
```

This example shows one slide at widths up to 640px, three slides up to 1024px,
and four slides above 1024px.

## Image-only carousel

Use `type: "image"` when you want a carousel without card content:

```ts
new Slider("#gallery", {
  sliderType: "carousel",
  slidesToShow: 3,
  slides: [
    { type: "image", src: "/images/one.jpg", alt: "Mountain lake" },
    { type: "image", src: "/images/two.jpg", alt: "Forest trail" },
    { type: "image", src: "/images/three.jpg", alt: "Coastal cliffs" }
  ],
  arrows: true,
  dots: true,
  swipe: true,
  responsive: {
    640: { slidesToShow: 1, arrows: false },
    1024: { slidesToShow: 2, arrows: false }
  }
});
```

## Options

| Option | Description |
| --- | --- |
| `sliderType` | `"hero"` or `"carousel"`. |
| `slides` | Array of `"hero"`, `"card"`, or `"image"` slide objects. When supplied, it replaces the container's existing children. |
| `slidesToShow` | Number of carousel slides visible at once. Hero sliders always show one. |
| `slidesToScroll` | Number of slides advanced per navigation step. |
| `responsive` | Breakpoint settings keyed by maximum viewport width, such as `640` or `1024`. |
| `arrows`, `dots`, `swipe` | Enable or disable navigation controls and touch/pointer swiping. |
| `infinite` | Wrap navigation from the last position back to the first. |
| `autoplay`, `autoplayDelay`, `pauseOnHover` | Configure automatic slide changes. |
| `gap` | Pixel gap between carousel slides. |
| `transitionDuration` | Slide transition duration in milliseconds. |
| `arrowColor`, `arrowButtonStyle`, `arrowIconStyle` | Customize arrow colors and appearance. |

Carousel defaults show four slides on desktop, three at widths up to 1024px, and
two at widths up to 640px. Hero sliders show one slide and autoplay by default;
carousel autoplay is off by default. See the `SliderOptions` type for the full
configuration and slide styling options.

## Running screenshots

These are captures of the slider running with illustrative landscape images.
The responsive carousel examples use four slides on desktop, three on tablet,
and one on mobile.

### Hero slider

<table>
  <thead><tr><th>Desktop (1440px)</th><th>Tablet (900px)</th><th>Mobile (390px)</th></tr></thead>
  <tbody><tr>
    <td><img src="docs/screenshots/hero-desktop.png" height="220" alt="Hero slider running on desktop"></td>
    <td><img src="docs/screenshots/hero-tablet.png" height="220" alt="Hero slider running on tablet"></td>
    <td><img src="docs/screenshots/hero-mobile.png" height="220" alt="Hero slider running on mobile"></td>
  </tr></tbody>
</table>

### Card carousel

<table>
  <thead><tr><th>Desktop (1440px)</th><th>Tablet (900px)</th><th>Mobile (390px)</th></tr></thead>
  <tbody><tr>
    <td><img src="docs/screenshots/carousel-cards-desktop.png" height="220" alt="Card carousel running on desktop"></td>
    <td><img src="docs/screenshots/carousel-cards-tablet.png" height="220" alt="Card carousel running on tablet"></td>
    <td><img src="docs/screenshots/carousel-cards-mobile.png" height="220" alt="Card carousel running on mobile"></td>
  </tr></tbody>
</table>

### Image-only carousel (no cards)

<table>
  <thead><tr><th>Desktop (1440px)</th><th>Tablet (900px)</th><th>Mobile (390px)</th></tr></thead>
  <tbody><tr>
    <td><img src="docs/screenshots/carousel-images-desktop.png" height="220" alt="Image-only carousel running on desktop"></td>
    <td><img src="docs/screenshots/carousel-images-tablet.png" height="220" alt="Image-only carousel running on tablet"></td>
    <td><img src="docs/screenshots/carousel-images-mobile.png" height="220" alt="Image-only carousel running on mobile"></td>
  </tr></tbody>
</table>

## Build from source

```sh
npm install
npm run build
```
