import { ServicesListEnum } from "@core/enums";

export interface GalleryInterface {
    id: string;
    thumbnailSource: string;
    title: string;
    serviceType: ServicesListEnum;
    description?: string;
  }