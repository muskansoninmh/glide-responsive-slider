import {
  AfterViewInit,
  Component,
  ElementRef,
  Input,
  OnDestroy,
  ViewChild
} from "@angular/core";
import Slider, { type SliderOptions } from "glide-responsive-slider";

@Component({
  selector: "glide-slider",
  standalone: true,
  template: `<div #container></div>`,
  styles: [":host { display: block; }"]
})
export class GlideSliderComponent implements AfterViewInit, OnDestroy {
  @Input({ required: true }) options!: SliderOptions;
  @ViewChild("container", { static: true })
  private container!: ElementRef<HTMLElement>;

  private slider?: Slider;

  ngAfterViewInit(): void {
    this.slider = new Slider(this.container.nativeElement, this.options);
  }

  ngOnDestroy(): void {
    this.slider?.destroy();
  }
}
