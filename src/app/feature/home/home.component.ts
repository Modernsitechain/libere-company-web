import {
  ChangeDetectionStrategy,
  Component,
  computed,
  signal
} from '@angular/core';
import { ServicesListEnum } from '@core/enums';
import { TranslateModule } from '@ngx-translate/core';
import { HeroFullComponent, IconComponent, TestimonialComponent, LabelComponent, BookingFormComponent, GalleryPreviewComponent } from '@shared/components';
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
    TranslateModule,
    ButtonDirective,
    LabelComponent,
    HeroFullComponent,
    IconComponent,
    TestimonialComponent,
    BookingFormComponent,
    GalleryPreviewComponent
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
      label: 'text.wedding',
      value: ServicesListEnum.WEDDING,
      desc: 'desc.wedding',
      videoSource: 'assets/videos/service-wedding.mp4',
      url: '/'
    },
    {
      label: 'text.birthday',
      value: ServicesListEnum.BIRTHDAY,
      desc: 'desc.birthday',
      videoSource: 'assets/videos/service-birthday.mp4',
      url: '/'
    },
    {
      label: 'text.graduation',
      value: ServicesListEnum.GRADUATION,
      desc: 'desc.graduation',
      videoSource: 'assets/videos/service-graduation.mp4',
      url: '/'
    },
    {
      label: 'text.family',
      value: ServicesListEnum.FAMILY,
      desc: 'desc.family',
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
