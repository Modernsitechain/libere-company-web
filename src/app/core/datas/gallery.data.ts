import { ServicesListEnum } from '@core/enums';
import { GalleryInterface } from '@core/interfaces';

export const galleries: GalleryInterface[] = [
  {
    id: 'to-have-and-to-hold',
    thumbnailSource: 'assets/images/wedding/wedding-1.jpg',
    title: 'To Have and to Hold',
    date: 'Bandung, 25 December 2024',
    description:
      '"To Have and to Hold" symbolizes a heartfelt promise of love, commitment, and unwavering support. It reflects the enduring bond shared in lifes journey together.',
    serviceType: ServicesListEnum.WEDDING
  }
];
