import {
  ChangeDetectionStrategy,
  Component,
  computed,
  signal
} from '@angular/core';
import { ServicesListEnum } from '@core/enums';
import { HeroFullComponent, IconComponent } from '@shared/components';
import { HeroFullVideoComponent } from '@shared/components/hero/hero-full-video/hero-full-video.component';
import { LabelComponent } from '@shared/components/label/label.component';
import { ButtonDirective } from '@shared/directives';

interface ServiceInterface {
  label: string;
  value: ServicesListEnum;
  desc: string;
  videoSource: string;
  url: string;
}
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    ButtonDirective,
    HeroFullVideoComponent,
    LabelComponent,
    HeroFullComponent,
    IconComponent
  ],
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

  public serviceActive = signal<ServicesListEnum>(ServicesListEnum.WEDDING);

  public services: ServiceInterface[] = [
    {
      label: 'Wedding',
      value: ServicesListEnum.WEDDING,
      desc: 'Capturing the special moments of your wedding day with professional and heartfelt attention, our wedding photography service provides comprehensive coverage from preparation to the final celebration. With top-quality photos, cinematic videos, and meticulous attention to detail, we ensure every beautiful memory of your big day is preserved in stunning visuals.',
      videoSource: 'assets/videos/service-wedding.mp4',
      url: '/'
    },
    {
      label: 'Birthday',
      value: ServicesListEnum.BIRTHDAY,
      desc: 'Our birthday photography service captures the joy and excitement of your special day with vibrant and creative visuals. From candid moments to posed portraits, we ensure every laugh, smile, and memorable detail is beautifully preserved, making your celebration unforgettable.',
      videoSource: 'assets/videos/service-birthday.mp4',
      url: '/'
    },
    {
      label: 'Graduation',
      value: ServicesListEnum.GRADUATION,
      desc: 'Celebrate your achievements with our graduation photography service, capturing the pride, joy, and excitement of this milestone moment. From individual portraits in your academic regalia to candid shots with loved ones, we create timeless memories of your success.',
      videoSource: 'assets/videos/service-graduation.mp4',
      url: '/'
    },
    {
      label: 'Family',
      value: ServicesListEnum.FAMILY,
      desc: 'Our family photography service brings your loved ones together in beautiful, heartfelt portraits. Whether it’s candid interactions or posed group shots, we capture the essence of your bond, creating cherished keepsakes that tell your family’s unique story.',
      videoSource: 'assets/videos/service-family.mp4',
      url: '/'
    }
  ];

  private intervalId: any;
  private INTERVAL_DURATION = 5000;

  public serviceNumber = computed<number>(() => {
    switch (this.serviceActive()) {
      case ServicesListEnum.WEDDING:
        return 1;
      case ServicesListEnum.BIRTHDAY:
        return 2;
      case ServicesListEnum.GRADUATION:
        return 3;
      default:
        return 4;
    }
  });

  constructor() {
    this.startAutoSlide();
  }

  public setServiceActive(service: ServicesListEnum): void {
    this.serviceActive.set(service);
  }

  public getService(service: ServicesListEnum): ServiceInterface | null {
    const data = this.services.find((s) => s.value === service);

    if (!data) {
      return null;
    }

    return data;
  }

  public previous(): void {
    if (this.serviceActive() === ServicesListEnum.FAMILY) {
      this.serviceActive.set(ServicesListEnum.GRADUATION);
    } else if (this.serviceActive() === ServicesListEnum.GRADUATION) {
      this.serviceActive.set(ServicesListEnum.BIRTHDAY);
    } else if (this.serviceActive() === ServicesListEnum.BIRTHDAY) {
      this.serviceActive.set(ServicesListEnum.WEDDING);
    } else {
      this.serviceActive.set(ServicesListEnum.FAMILY);
    }
  }

  public next(): void {
    if (this.serviceActive() === ServicesListEnum.WEDDING) {
      this.serviceActive.set(ServicesListEnum.BIRTHDAY);
    } else if (this.serviceActive() === ServicesListEnum.BIRTHDAY) {
      this.serviceActive.set(ServicesListEnum.GRADUATION);
    } else if (this.serviceActive() === ServicesListEnum.GRADUATION) {
      this.serviceActive.set(ServicesListEnum.FAMILY);
    } else {
      this.serviceActive.set(ServicesListEnum.WEDDING);
    }
  }

  private startAutoSlide() {
    this.intervalId = setInterval(() => {
      this.next();
    }, this.INTERVAL_DURATION);
  }

  ngOnDestroy() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }
}
