export interface DetailListInterface {
  id: string;
  title:string;
  description: string;
  details: DetailInterface[];
}

export interface DetailInterface {
  id: string;
  imageSource: string;
  thumbnailSource?: string;
}
