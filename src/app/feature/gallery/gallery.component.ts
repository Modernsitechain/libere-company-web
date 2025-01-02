import {
  ChangeDetectionStrategy,
  Component,
  effect,
  signal
} from '@angular/core';
import { Event } from '@angular/router';
import { ServicesListEnum } from '@core/enums';
import { OptionInterface } from '@core/interfaces';
import { TranslateModule } from '@ngx-translate/core';
import { BaseSectionComponent } from '@shared/components/base-section/base-section.component';
import { ChipComponent } from '@shared/components/chip/chip.component';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [BaseSectionComponent, TranslateModule, ChipComponent],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class GalleryComponent {
  public serviceTypeList: OptionInterface<ServicesListEnum | 'all'>[] = [
    {
      name: 'All',
      value: 'all'
    },
    {
      name: 'Wedding',
      value: ServicesListEnum.WEDDING
    },
    {
      name: 'Graduation',
      value: ServicesListEnum.GRADUATION
    },
    {
      name: 'Birthday',
      value: ServicesListEnum.BIRTHDAY
    },
    {
      name: 'Family',
      value: ServicesListEnum.FAMILY
    }
  ];

  public selectedServiceType = signal<'all' | ServicesListEnum>('all');

  constructor(){
    effect(() => {
      console.log('Type => ', this.selectedServiceType())
    })
  }
  
  public onClick(selectedData: ServicesListEnum | 'all'):void {
    this.selectedServiceType.set(selectedData);
  }

  public isSelected(serviceType: ServicesListEnum | 'all'): boolean {
    if (this.selectedServiceType() === serviceType) {
      return true;
    }
    return false;
  }
}
