import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  signal
} from '@angular/core';
import { galleries } from '@core/datas';
import { ServicesListEnum } from '@core/enums';
import { GalleryInterface, OptionInterface } from '@core/interfaces';
import { TranslateModule } from '@ngx-translate/core';
import {
  BaseSectionComponent,
  CardComponent,
  ChipComponent,
} from '@shared/components';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [
    BaseSectionComponent,
    TranslateModule,
    ChipComponent,
    BaseSectionComponent,
    CardComponent
  ],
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

  public filteredGalleries = computed<GalleryInterface[]>(() => {
    if (this.selectedServiceType() != 'all') {
      return galleries.filter(
        (gallery) => gallery.serviceType === this.selectedServiceType()
      );
    }

    return this.shuffleArray(galleries);
  });

  constructor() {
    effect(() => {
      console.log('Type => ', this.selectedServiceType());
    });
  }

  public onClick(selectedData: ServicesListEnum | 'all'): void {
    this.selectedServiceType.set(selectedData);
  }

  public isSelected(serviceType: ServicesListEnum | 'all'): boolean {
    if (this.selectedServiceType() === serviceType) {
      return true;
    }
    return false;
  }

  private shuffleArray<T>(array: T[]): T[] {
    return array.sort(() => Math.random() - 0.5);
  }
}
