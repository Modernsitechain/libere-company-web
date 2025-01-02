import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { BaseSectionComponent } from '@shared/components/base-section/base-section.component';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [BaseSectionComponent, TranslateModule],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class GalleryComponent {

}
