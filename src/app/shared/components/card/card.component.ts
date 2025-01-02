import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ButtonDirective } from '@shared/directives';
import { LabelComponent } from '../label/label.component';
import { IconComponent } from '../icon/icon.component';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [
    NgOptimizedImage,
    ButtonDirective,
    LabelComponent,
    IconComponent,
    TranslateModule
  ],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CardComponent {
  public thumbnailSource = input.required<string>();
  public title = input.required<string>();
  public description = input<string | undefined>(undefined);
  public detailButton = input.required<string>();
}
