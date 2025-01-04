import { ServicesListEnum } from "@core/enums";

export interface GalleryInterface {
    id: string;
    thumbnailSource: string;
    title: string;
    date: string;
    serviceType: ServicesListEnum;
    description?: string;
  }