# React consumer demo

This example consumes the built package through its npm exports and demonstrates
both carousel cards and a hero slider. The slider itself does not depend on React.
The `GlideSlider` React component uses a ref for its host element and calls
`destroy()` when it unmounts, so no selector ID or CSS class is needed.
Carousel arrows sit outside the clipped slide viewport; hero arrows remain over
the hero image. The carousel shows two cards on mobile (up to 640px), three on
tablets (up to 1024px), and four on desktop. Carousel arrows are hidden on mobile
and tablets; swipe remains enabled.
Hero images preserve their original aspect ratio as the viewport changes. Card
images fill a responsive fixed-height box; set `imageStyle` to customize the
height, `objectFit`, or `objectPosition`.

From the repository root, build the library first:

```sh
npm run build
```

Then run the example:

```sh
cd examples/react-demo
npm install
npm run dev
```
