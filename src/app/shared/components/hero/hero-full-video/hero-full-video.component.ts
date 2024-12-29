import { ChangeDetectionStrategy, Component, effect, ElementRef, input, model, viewChild } from '@angular/core';

@Component({
  selector: 'app-hero-full-video',
  standalone: true,
  imports: [],
  templateUrl: './hero-full-video.component.html',
  styleUrl: './hero-full-video.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeroFullVideoComponent {

  public videoElement = viewChild<ElementRef<HTMLVideoElement>>('videoElement');

  public videoSource = model<string>('assets/images/hero/example-video.mp4');
  public overlay = input<boolean>(false);
  public overlayColor = input<string>('rgba(0, 0, 0, 0.3)');
  public overlayOpacity = input<number>(1);
  public poster = input<string>('assets/images/hero/hero-image-1.jpeg');

  testSignal = effect(() => {
    const videoElement = this.videoElement()?.nativeElement;

    if(videoElement){
      videoElement.src = this.videoSource();
      videoElement.load();
    }
  })

}
