import {
  ChangeDetectionStrategy,
  Component,
  model,
  output,
} from '@angular/core';

@Component({
  selector: 'app-chip',
  standalone:  true, 
  imports: [],
  templateUrl: './chip.component.html',
  styleUrl: './chip.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChipComponent {
  public isSelected = model<boolean>();
  public readonly click = output();

  public onClick(){
    this.click.emit();
  }
}
