import { ServicesListEnum } from "@core/enums";

export namespace BeforePriceList {
  export interface Form {
    fullName: string;
    phoneNumber: number;
    email: string;
    numberPerson: number;
    service: ServicesListEnum | string;
    date?: string;
  };
}