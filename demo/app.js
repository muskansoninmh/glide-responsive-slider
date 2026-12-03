import { Slider } from "../dist/index.mjs";
import { landscapeImages } from "../examples/shared/landscapeImages.js";

// new Slider(".hero", {
//   sliderType: "hero",
//   slides: [{
//     type: "hero",
//     src: landscapeImages[0],
//     title: "Welcome",
//     description: "Hero description",
//     textPosition: "bottom-left",
//     button: { label: "Explore", onClick: () => console.log("Clicked") }
//   },
// {
//     type: "hero",
//     src: landscapeImages[1],
//     title: "Welcome",
//     description: "Hero description",
//     textPosition: "bottom-left",
//     button: { label: "Explore", onClick: () => console.log("Clicked") }
//   },
//   {
//     type: "hero",
//     src: landscapeImages[2],
//     title: "Welcome",
//     description: "Hero description",
//     textPosition: "bottom-left",
//     button: { label: "Explore", onClick: () => console.log("Clicked") }
//   },
// ]
// });

new Slider(".carousel", {
  sliderType: "carousel",
  slidesToShow: 3,
  slidesToScroll: 1,
  arrows: true,
  dots: true,
  swipe: true,
  slides: [
    {
      type: "card",
      image: landscapeImages[0],
      imageAlt: "Card image 1",
      title: "Welcome",
      description: "Hero description",
      actions: [
        {
          label: "Explore",
          onClick: () => console.log("Card 1 action clicked")
        }
      ]
    },
    {
      type: "card",
      image: landscapeImages[1],
      imageAlt: "Card image 2",
      title: "Welcome",
      description: "Hero description",
      actions: [
        {
          label: "Explore",
          onClick: () => console.log("Card 2 action clicked")
        }
      ]
    },
    {
      type: "card",
      image: landscapeImages[2],
      imageAlt: "Card image 3",
      title: "Welcome",
      description: "Hero description",
      actions: [
        {
          label: "Explore",
          onClick: () => console.log("Card 3 action clicked")
        }
      ]
    },
    {
      type: "card",
      image: landscapeImages[3],
      imageAlt: "Card image 4",
      title: "Welcome",
      description: "Hero description",
      actions: [
        {
          label: "Explore",
          onClick: () => console.log("Card 4 action clicked")
        }
      ]
    }
  ]
});