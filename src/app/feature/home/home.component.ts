import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HeroFullComponent } from '@shared/components';
import { HeroFullVideoComponent } from '@shared/components/hero/hero-full-video/hero-full-video.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HeroFullComponent, HeroFullVideoComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomeComponent {
  public imagesList = [
    'assets/images/hero/hero-image-1.jpeg',
    'assets/images/hero/hero-image-2.jpeg',
    'assets/images/hero/hero-image-3.jpeg',
    'assets/images/hero/hero-image-4.jpeg',
    'assets/images/hero/hero-image-5.jpeg'
  ];
}
