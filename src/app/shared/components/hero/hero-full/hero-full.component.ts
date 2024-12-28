import {
  ChangeDetectionStrategy,
  Component,
  input,
  signal
} from '@angular/core';
import { IconComponent } from '@shared/components/icon/icon.component';
import { LabelComponent } from '@shared/components/label/label.component';
import { ButtonDirective } from '@shared/directives';

@Component({
  selector: 'app-hero-full',
  standalone: true,
  imports: [ButtonDirective, LabelComponent, IconComponent],
  templateUrl: './hero-full.component.html',
  styleUrl: './hero-full.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeroFullComponent {
  public images = input<string[]>(['assets/images/hero/hero-image-1.jpeg']);

  public currentSlide = signal<number>(0);

  // private intervalId: any;

  // constructor() {
  //   this.startAutoSlide();
  // }

  public next() {
    if (this.currentSlide() >= this.images().length - 1) {
      this.currentSlide.set(0);
    } else {
      this.currentSlide.set(this.currentSlide() + 1);
    }
  }

  public previous() {
    if (this.currentSlide() <= 0) {
      this.currentSlide.set(this.images().length - 1);
    } else {
      this.currentSlide.set(this.currentSlide() - 1);
    }
  }

  // private startAutoSlide() {
  //   this.intervalId = setInterval(() => {
  //     this.next();
  //   }, 5000);
  // }

  // ngOnDestroy() {
  //   if (this.intervalId) {
  //     clearInterval(this.intervalId);
  //   }
  // }
}
