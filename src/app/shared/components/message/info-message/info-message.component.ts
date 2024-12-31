import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IconComponent } from '@shared/components';

@Component({
  selector: 'app-info-message',
  imports: [IconComponent],
  standalone: true,
  templateUrl: './info-message.component.html',
  styleUrl: './info-message.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class InfoMessageComponent {
  public readonly show = input<boolean>(true);
  public readonly message = input<string|undefined>(undefined);
}
