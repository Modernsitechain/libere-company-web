import {
  ChangeDetectionStrategy,
  Component,
  effect,
  inject,
  signal
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { detailLists } from '@core/datas';
import { DetailListInterface } from '@core/interfaces';
import { TranslateModule } from '@ngx-translate/core';
import { CardComponent, ChipComponent, IconComponent } from '@shared/components';

@Component({
  selector: 'app-detail',
  standalone: true,
  imports: [ChipComponent, CardComponent, IconComponent, TranslateModule],
  templateUrl: './detail.component.html',
  styleUrl: './detail.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DetailComponent {
  private activatedRoute = inject(ActivatedRoute);
  private router = inject(Router);

  public id = signal<string | undefined>(undefined);
  public data = signal<DetailListInterface | undefined>(undefined);

  constructor() {
    effect(() => {
      if (this.id() === '') {
        this.router.navigate(['gallery']);
      } else {
        const filteredData = detailLists.find((data) => data.id === this.id());
        
        if (!filteredData) {
          this.router.navigate(['gallery']);
        }
      }
    });
  }

  ngOnInit() {
    this.id.set(this.activatedRoute.snapshot.paramMap.get('id') || '');
    this.getData();
  }

  public getData():void{
    const filteredData = detailLists.find((data) => data.id === this.id());
    this.data.set(filteredData);
  }
}
