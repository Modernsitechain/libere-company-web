import { ServicesListEnum } from "@core/enums";

export interface GalleryInterface {
    thumbnailSource: string;
    title: string;
    serviceType: ServicesListEnum;
    description?: string;
    buttonUrl: string;
  }