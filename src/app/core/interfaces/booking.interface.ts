import { ServicesListEnum } from '@core/enums';

export namespace Booking {
  export type Base = {
    fullName: string;
    service: ServicesListEnum | string;
    email: string;
  };

  export type Form = Pick<Base, 'fullName' | 'service' | 'email'>;
}
