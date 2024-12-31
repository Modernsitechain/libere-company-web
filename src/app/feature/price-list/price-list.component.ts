import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PricelistSectionComponent } from '@shared/components';

@Component({
  selector: 'app-price-list',
  standalone: true,
  imports: [PricelistSectionComponent],
  templateUrl: './price-list.component.html',
  styleUrl: './price-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PriceListComponent {

}
