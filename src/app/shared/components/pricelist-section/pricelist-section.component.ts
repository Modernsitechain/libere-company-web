import {
  ChangeDetectionStrategy,
  Component,
  computed,
  signal
} from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { BaseSectionComponent } from '../base-section/base-section.component';
import { IconComponent } from '../icon/icon.component';

interface PricelistInterface {
  imageSource: string;
  alt: string;
}
@Component({
  selector: 'app-pricelist-section',
  standalone: true,
  imports: [
    TranslateModule,
    BaseSectionComponent,
    IconComponent
  ],
  templateUrl: './pricelist-section.component.html',
  styleUrl: './pricelist-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PricelistSectionComponent {
  public pricelistImages: PricelistInterface[] = [
    {
      imageSource: 'assets/images/pricelists/pricelist-1.jpeg',
      alt: 'pricelist'
    },
    {
      imageSource: 'assets/images/pricelists/pricelist-2.jpeg',
      alt: 'pricelist'
    },
    {
      imageSource: 'assets/images/pricelists/pricelist-3.jpeg',
      alt: 'pricelist'
    },
    {
      imageSource: 'assets/images/pricelists/pricelist-4.jpeg',
      alt: 'pricelist'
    },
    {
      imageSource: 'assets/images/pricelists/pricelist-5.jpeg',
      alt: 'pricelist'
    },
    {
      imageSource: 'assets/images/pricelists/pricelist-6.jpeg',
      alt: 'pricelist'
    },
    {
      imageSource: 'assets/images/pricelists/pricelist-7.jpeg',
      alt: 'pricelist'
    },
    {
      imageSource: 'assets/images/pricelists/pricelist-8.jpeg',
      alt: 'pricelist'
    },
    {
      imageSource: 'assets/images/pricelists/pricelist-9.jpeg',
      alt: 'pricelist'
    },
    {
      imageSource: 'assets/images/pricelists/pricelist-10.jpeg',
      alt: 'pricelist'
    },
    {
      imageSource: 'assets/images/pricelists/pricelist-11.jpeg',
      alt: 'pricelist'
    },
    {
      imageSource: 'assets/images/pricelists/pricelist-12.jpeg',
      alt: 'pricelist'
    },
    {
      imageSource: 'assets/images/pricelists/pricelist-13.jpeg',
      alt: 'pricelist'
    },
    {
      imageSource: 'assets/images/pricelists/pricelist-14.jpeg',
      alt: 'pricelist'
    },
    {
      imageSource: 'assets/images/pricelists/pricelist-15.jpeg',
      alt: 'pricelist'
    },
    {
      imageSource: 'assets/images/pricelists/pricelist-16.jpeg',
      alt: 'pricelist'
    },
    {
      imageSource: 'assets/images/pricelists/pricelist-17.jpeg',
      alt: 'pricelist'
    },
    {
      imageSource: 'assets/images/pricelists/pricelist-18.jpeg',
      alt: 'pricelist'
    },
    {
      imageSource: 'assets/images/pricelists/pricelist-19.jpeg',
      alt: 'pricelist'
    },
    {
      imageSource: 'assets/images/pricelists/pricelist-20.jpeg',
      alt: 'pricelist'
    },
    {
      imageSource: 'assets/images/pricelists/pricelist-21.jpeg',
      alt: 'pricelist'
    },
    {
      imageSource: 'assets/images/pricelists/pricelist-22.jpeg',
      alt: 'pricelist'
    },
    {
      imageSource: 'assets/images/pricelists/pricelist-23.jpeg',
      alt: 'pricelist'
    },
    {
      imageSource: 'assets/images/pricelists/pricelist-24.jpeg',
      alt: 'pricelist'
    },
    {
      imageSource: 'assets/images/pricelists/pricelist-25.jpeg',
      alt: 'pricelist'
    },
    {
      imageSource: 'assets/images/pricelists/pricelist-26.jpeg',
      alt: 'pricelist'
    },
    {
      imageSource: 'assets/images/pricelists/pricelist-27.jpeg',
      alt: 'pricelist'
    },
    {
      imageSource: 'assets/images/pricelists/pricelist-28.jpeg',
      alt: 'pricelist'
    },
    {
      imageSource: 'assets/images/pricelists/pricelist-29.jpeg',
      alt: 'pricelist'
    },
    {
      imageSource: 'assets/images/pricelists/pricelist-30.jpeg',
      alt: 'pricelist'
    },
  ];

  public selectedIndex = signal<number>(0);
  public selectedPricelist = computed(
    () => this.pricelistImages[this.selectedIndex()]
  );

  public next(): void {
    this.selectedIndex.update(currentIndex => {
      return currentIndex >= this.pricelistImages.length - 1 
        ? 0 
        : currentIndex + 1;
    });
  }

  public prev(): void {
    this.selectedIndex.update(currentIndex => {
      return currentIndex <= 0 
        ? this.pricelistImages.length - 1 
        : currentIndex - 1;
    });
  }
}
