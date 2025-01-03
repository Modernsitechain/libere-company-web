import { NgOptimizedImage } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input
} from '@angular/core';
import { ButtonDirective } from '@shared/directives';
import { LabelComponent } from '../label/label.component';
import { IconComponent } from '../icon/icon.component';
import { TranslateModule } from '@ngx-translate/core';
import { Router } from '@angular/router';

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
  public detailUrl = input.required<string>();

  public router = inject(Router);

  public async goDetail(): Promise<void> {
    await this.router.navigate([this.detailUrl()]);
  }
}
