import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-base-section',
  standalone: true,
  imports: [],
  templateUrl: './base-section.component.html',
  styleUrl: './base-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BaseSectionComponent {
  public title = input.required<string>();
  public desc = input.required<string>();
}
