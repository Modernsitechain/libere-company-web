export interface MenuInterface{
    label: string;
    url: string;
    subMenu?: SubMenuInterface[];
}

interface SubMenuInterface{
    label: string;
    url: string;
}