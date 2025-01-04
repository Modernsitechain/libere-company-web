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
  },
  {
    id: 'from-this-day-forward',
    thumbnailSource: 'assets/images/wedding/wedding-6.jpg',
    title: 'From This Day Forward',
    date: 'Bandung, 1 January 2025',
    description:
      'It signifies a fresh beginning and a pledge to embrace the future together. This phrase marks a commitment to building a shared life filled with love, trust, and hope.',
    serviceType: ServicesListEnum.WEDDING
  },
  {
    id: 'another-year-older',
    thumbnailSource: 'assets/images/birthday/birthday-1.jpg',
    title: 'Another year older, another adventure complete!',
    date: 'Jakarta, 10 December 2024',
    description:
      'It celebrates growth and the thrill of new experiences. Each passing year marks a chapter filled with memories, milestones, and adventures.',
    serviceType: ServicesListEnum.BIRTHDAY
  },
  {
    id: 'birthday-vibes',
    thumbnailSource: 'assets/images/birthday/birthday-6.jpg',
    title: 'Birthday Vibes',
    date: 'Bandung, 4 December 2024',
    description:
      'A celebration of joy, love, and all the good energy a special day brings. Its the perfect time to embrace happiness and create unforgettable memories.',
    serviceType: ServicesListEnum.BIRTHDAY
  },
  {
    id: 'the-tassel-was-worth-the-hassle',
    thumbnailSource: 'assets/images/graduation/graduation-1.jpg',
    title: 'The tassel was worth the hassle',
    date: 'Bandung, 12 December 2024',
    description:
      'A perfect way to celebrate the hard work and dedication that led to graduation. Every challenge faced along the journey makes the achievement even sweeter!',
    serviceType: ServicesListEnum.GRADUATION
  },
  {
    id: 'class-of-the-year',
    thumbnailSource: 'assets/images/graduation/graduation-6.jpg',
    title: 'Class of 2024, we did it!',
    date: 'Bandung, 27 Oktober 2024',
    description:
      'A proud celebration of perseverance, teamwork, and achievement. The Class of 2024 marks the beginning of new opportunities and endless possibilities!',
    serviceType: ServicesListEnum.GRADUATION
  },
  {
    id: 'better-together',
    thumbnailSource: 'assets/images/family/family-1.jpg',
    title: 'Better Together',
    date: 'Bandung, 15 November 2024',
    description:
      'A reminder that unity and collaboration make everything stronger. Together, we achieve more, create more, and grow more.',
    serviceType: ServicesListEnum.FAMILY
  },
  {
    id: 'home-is-with-you',
    thumbnailSource: 'assets/images/family/family-6.jpg',
    title: 'Home is with you',
    date: 'Bandung, 17 December 2024',
    description:
    'A heartfelt expression that true comfort and belonging are found in the presence of a loved one. It’s a reminder that home is not a place but a feeling shared together.',
    serviceType: ServicesListEnum.FAMILY
  }
];
