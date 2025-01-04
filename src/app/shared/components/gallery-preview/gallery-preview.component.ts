import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonDirective } from '@shared/directives';
import { LabelComponent } from '../label/label.component';
import { Router } from '@angular/router';
import { CardComponent } from '../card/card.component';
import { galleries } from '@core/datas';
import { GalleryInterface } from '@core/interfaces';

@Component({
  selector: 'app-gallery-preview',
  standalone: true,
  imports: [TranslateModule, ButtonDirective, LabelComponent, CardComponent],
  templateUrl: './gallery-preview.component.html',
  styleUrl: './gallery-preview.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class GalleryPreviewComponent {
  private router = inject(Router);

  public filteredGalleries = signal<GalleryInterface[]>([]);

  private resizeListener: any;
  ngOnInit(){
    this.updateFilteredGalleries();
    this.resizeListener = window.addEventListener("resize", () => this.updateFilteredGalleries());
  }


  public async loadMore():Promise<void>{
    await this.router.navigate(['gallery']);
  }

  private updateFilteredGalleries() {
    const isMobile = window.innerWidth <= 768;
    const sliceCount = isMobile ? 3 : 5;
    console.log('hey');
    this.filteredGalleries.set(galleries.slice(0, sliceCount));
  }

  ngOnDestroy() {
    window.removeEventListener("resize", this.resizeListener);
  }
}
