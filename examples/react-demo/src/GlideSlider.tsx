import { useEffect, useRef } from "react";
import Slider, { type SliderOptions } from "glide-responsive-slider";

interface GlideSliderProps {
  options: SliderOptions;
}

export function GlideSlider({ options }: GlideSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }

    const slider = new Slider(container, options);
    return () => slider.destroy();
  }, [options]);

  return <div ref={containerRef} />;
}
