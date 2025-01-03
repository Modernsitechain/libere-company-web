import { ServicesListEnum } from '@core/enums';
import { GalleryInterface } from '@core/interfaces';


export const galleries: GalleryInterface[] = [
  {
    id: 'example-wedding',
    thumbnailSource: 'assets/images/hero/hero-image-3.jpeg',
    title: 'wedding',
    description:
      'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Consequuntur, nobis.',
    serviceType: ServicesListEnum.WEDDING
  },
  {
    id: 'example-graduation',
    thumbnailSource: 'assets/images/people/eva.jpg',
    title: 'graduation',
    description:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Blanditiis laboriosam iure dicta aliquam sunt vel',
    serviceType: ServicesListEnum.GRADUATION
  },
  {
    id: 'example-birthday',
    thumbnailSource: 'assets/images/people/jamal.jpg',
    title: 'birthday',
    description:
      'adipisicing elit. Magni delectus ullam cupiditate. Alias, temporibus? Possimus fugiat numquam tenetur vitae rem!',
    serviceType: ServicesListEnum.BIRTHDAY
  },
  {
    id: 'example-family',
    thumbnailSource: 'assets/images/hero/hero-image-5.jpeg',
    title: 'family',
    description:
      'sit amet consectetur adipisicing elit. Consequuntur, nobis. Lorem ipsum dolor sit amet',
    serviceType: ServicesListEnum.FAMILY
  },
];