import { IconName } from '@shared/components';

export interface OptionObject {
  name: string;
  value: any;
  translate?: boolean;
  country?: string;
  icon?: IconName;
}
