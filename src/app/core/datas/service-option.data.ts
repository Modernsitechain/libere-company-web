import { ServicesListEnum } from '@core/enums';
import { OptionInterface } from '@core/interfaces';

export const serviceOptions: OptionInterface<ServicesListEnum>[] = [
  {
    name: 'Wedding',
    value: ServicesListEnum.WEDDING,
  },
  {
    name: 'Birthday',
    value: ServicesListEnum.BIRTHDAY,
  },
  {
    name: 'Graduation',
    value: ServicesListEnum.GRADUATION,
  },
  {
    name: 'Family',
    value: ServicesListEnum.FAMILY,
  }
];
