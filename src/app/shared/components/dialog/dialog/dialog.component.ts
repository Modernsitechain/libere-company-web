import {
  Component,
  EventEmitter,
  input,
  Output
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconComponent } from '@shared/components/icon/icon.component';

@Component({
  selector: 'app-dialog',
  standalone: true,
  imports: [CommonModule, IconComponent],
  templateUrl: './dialog.component.html',
  styleUrls: ['./dialog.component.scss']
})
export class DialogComponent {

  public btnClose = input<boolean>(false);

  @Output()
  public closeClicked = new EventEmitter<void>();

  public close(): void {
    this.closeClicked.emit();
  }
}
