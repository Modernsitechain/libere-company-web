import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DialogComponent } from '../dialog/dialog/dialog.component';
import { FormBase } from '@core/classes';
import { BeforePriceList } from '@core/interfaces/before-pricelist.interface';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Observable } from 'rxjs';
import { ServicesListEnum } from '@core/enums';
import { InputComponent } from '../input/input/input.component';
import { SingleSelectInputComponent } from '../input/single-select-input/single-select-input.component';
import { TranslateModule } from '@ngx-translate/core';
import { FormComponent, FormFieldComponent } from '../form';
import { numberPersonOptions, serviceOptions } from '@core/datas';
import { ButtonDirective } from '@shared/directives';

@Component({
  selector: 'app-before-pricelist-form',
  standalone: true,
  imports: [
    DialogComponent,
    InputComponent,
    SingleSelectInputComponent,
    TranslateModule,
    FormComponent,
    FormFieldComponent,
    ButtonDirective
  ],
  templateUrl: './before-pricelist-form.component.html',
  styleUrl: './before-pricelist-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BeforePricelistFormComponent extends FormBase<
  BeforePriceList.Form,
  unknown
> {
  public serviceOpt = serviceOptions;
  public numberPersonOpt = numberPersonOptions;

  public override form = new FormGroup({
    fullName: new FormControl<string | null>(null, {
      validators: [Validators.required]
    }),
    phoneNumber: new FormControl<number | null>(null, {
      validators: [Validators.required]
    }),
    email: new FormControl<string | null>(null, {
      validators: [Validators.required, Validators.email]
    }),
    numberPerson: new FormControl<number | null>(null, {
      validators: [Validators.required]
    }),
    service: new FormControl<ServicesListEnum | string | null>(null, {
      validators: [Validators.required]
    }),
    date: new FormControl<string | null>(null)
  });
  protected override onSubmit(item: BeforePriceList.Form): Observable<unknown> {
    throw new Error('Method not implemented.');
  }
}
