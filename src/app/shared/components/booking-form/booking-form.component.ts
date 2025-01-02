import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { FormBase } from '@core/classes';
import { ServicesListEnum } from '@core/enums';
import { Booking } from '@core/interfaces/booking.interface';
import { Observable, of } from 'rxjs';
import { InputComponent } from '../input/input/input.component';
import { SingleSelectInputComponent } from '../input/single-select-input/single-select-input.component';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonDirective } from '@shared/directives';
import { FormComponent, FormFieldComponent } from '../form';
import { hereUsOption, serviceOptions } from '@core/datas';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-booking-form',
  standalone: true,
  imports: [
    InputComponent,
    SingleSelectInputComponent,
    TranslateModule,
    ButtonDirective,
    FormComponent,
    FormFieldComponent,
    CommonModule
  ],
  templateUrl: './booking-form.component.html',
  styleUrl: './booking-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BookingFormComponent extends FormBase<Booking.Form, unknown> {

  public serviceOpt = serviceOptions;
  public hereUsOpt = hereUsOption;
  
  public override form = new FormGroup({
    fullName: new FormControl<string | null>(null, {
      validators: [Validators.required]
    }),
    hereUs: new FormControl<string | null>(null, {
      validators: [Validators.required]
    }),
    service: new FormControl<ServicesListEnum | string | null>(null, {
      validators: [Validators.required]
    }),
    email: new FormControl<string | null>(null, {
      validators: [Validators.required, Validators.email]
    })
  });

  protected override onSubmit(item: Booking.Form): Observable<unknown> {
    console.log('item', item);

    return of();
  }
}
