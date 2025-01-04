import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonDirective } from '@shared/directives';
import { LabelComponent } from '../label/label.component';
import { Router } from '@angular/router';
import { CardComponent } from '../card/card.component';
import { galleries } from '@core/datas';

@Component({
  selector: 'app-gallery-preview',
  standalone: true,
  imports: [TranslateModule, ButtonDirective, LabelComponent, CardComponent],
  templateUrl: './gallery-preview.component.html',
  styleUrl: './gallery-preview.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class GalleryPreviewComponent {

  public filteredGalleries = galleries.slice(0, 5);


  private router = inject(Router);
  public async loadMore():Promise<void>{
    await this.router.navigate(['gallery']);
  }
}
