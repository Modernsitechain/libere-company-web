import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-hero-full-video',
  standalone: true,
  imports: [],
  templateUrl: './hero-full-video.component.html',
  styleUrl: './hero-full-video.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeroFullVideoComponent {
  public videoSource = input<string>('assets/images/hero/example-video.mp4');
  public overlay = input<boolean>(false);
  public overlayColor = input<string>('rgba(0, 0, 0, 0.5)');
  public overlayOpacity = input<number>(0.5);
  public poster = input<string>('/images/hero/hero-image-1.jpeg')
}
