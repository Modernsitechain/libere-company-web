import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { LabelComponent } from '@shared/components/label/label.component';
import { ButtonDirective } from '@shared/directives';

@Component({
  selector: 'app-hero-full',
  standalone: true,
  imports: [ButtonDirective, LabelComponent],
  templateUrl: './hero-full.component.html',
  styleUrl: './hero-full.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeroFullComponent {
  public images = input<string[]>(['assets/images/hero/hero-image-1.jpeg']);
}
